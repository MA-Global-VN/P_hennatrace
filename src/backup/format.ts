/**
 * The backup file envelope (product.md §3.11, S-14): a fixed 64-byte header + the zip (see pack.ts), encrypted with
 * AES-256-GCM when the user typed a password, plain otherwise. From A010 (magic TRPBAK → HNTBAK), plus "no password".
 *
 *   0  magic "HNTBAK" (6)          28 nonce (12)                 — zeros without a password
 *   6  format version (1)          40 key check (16)             — sha256("hennatrace-key-check" ‖ key)[0..16]; zeros
 *   7  KDF id (1): 0 = no password, 1 = PBKDF2-SHA256              56 header checksum (8) = sha256(bytes 0..56)[0..8]
 *   8  KDF cost (u32 BE)           64 body: AES-GCM ciphertext + 16-byte tag (AAD = bytes 0..64), or the zip itself
 *  12  salt (16)
 *
 * Errors tell apart: not a backup · made by a newer app · damaged header / data · wrong password (the key check).
 * Forgetting the password = the file can't be opened (S-14 says so). The KDF cost is written in every file.
 */
import { gcm } from '@noble/ciphers/aes.js';
import { sha256 } from '@noble/hashes/sha2.js';
import { concatBytes, utf8ToBytes } from '@noble/hashes/utils.js';

import { codec } from './codec';
import { pbkdf2Sha256 } from './kdf';

export const MAGIC = utf8ToBytes('HNTBAK');
export const FORMAT_VERSION = 1;
export const KDF_NONE = 0;
export const KDF_PBKDF2_SHA256 = 1;
export const HEADER_LENGTH = 64;
const SALT_LEN = 16;
const NONCE_LEN = 12;
const CHECK_LEN = 16;

/**
 * Password → key cost. PBKDF2 runs in native code on the phone (./kdf.ts; JS took 14 min on the A13 for 310 000 —
 * A008 B-101). TODO(A13): time native deriveKey on the A13 release build before raising it (OWASP 2023: 600 000).
 */
export const BACKUP_KDF = { id: KDF_PBKDF2_SHA256, iterations: 310_000 } as const;

export type BackupErrorCode =
  /** "This file isn't a Henna Trace backup". */
  | 'not_backup'
  /** "This backup is from a newer version — update the app first". */
  | 'newer_version'
  /** Damaged file (same message as not_backup on S-14, or "This backup file is damaged"). */
  | 'corrupt'
  /** "Wrong password". */
  | 'wrong_password'
  /** The file has a password and none was given (S-14 asks for it). */
  | 'password_needed'
  /** "Not enough storage to create the backup" / to restore it. */
  | 'no_space';

export class BackupError extends Error {
  constructor(
    readonly code: BackupErrorCode,
    message: string = code,
  ) {
    super(message);
    this.name = 'BackupError';
  }
}

export type Rng = (length: number) => Uint8Array;

export interface BackupKey {
  kdf: number;
  iterations: number;
  salt: Uint8Array;
  key: Uint8Array;
}

export async function deriveKey(password: string, salt: Uint8Array, iterations: number = BACKUP_KDF.iterations, kdf: number = BACKUP_KDF.id): Promise<BackupKey> {
  if (kdf !== KDF_PBKDF2_SHA256) throw new BackupError('newer_version', `unknown kdf ${kdf}`);
  const key = await pbkdf2Sha256(utf8ToBytes(password.normalize('NFC')), salt, iterations, 32);
  return { kdf, iterations, salt, key };
}

/** New random salt + key for this backup's password. */
export function newBackupKey(password: string, rng: Rng, iterations: number = BACKUP_KDF.iterations): Promise<BackupKey> {
  return deriveKey(password, rng(SALT_LEN), iterations);
}

const keyCheck = (key: Uint8Array) => sha256(concatBytes(utf8ToBytes('hennatrace-key-check'), key)).slice(0, CHECK_LEN);

function equal(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a[i]! ^ b[i]!;
  return d === 0;
}

export interface BackupHeader {
  version: number;
  kdf: number;
  iterations: number;
  salt: Uint8Array;
  nonce: Uint8Array;
  check: Uint8Array;
}

function writeHeader(k: BackupKey | null, nonce: Uint8Array | null): Uint8Array {
  const h = new Uint8Array(HEADER_LENGTH);
  h.set(MAGIC, 0);
  h[6] = FORMAT_VERSION;
  h[7] = k ? k.kdf : KDF_NONE;
  if (k && nonce) {
    new DataView(h.buffer).setUint32(8, k.iterations, false);
    h.set(k.salt, 12);
    h.set(nonce, 28);
    h.set(keyCheck(k.key), 40);
  }
  h.set(sha256(h.subarray(0, 56)).subarray(0, 8), 56);
  return h;
}

/** Reads and checks the header only (S-14 then knows whether to ask for the password). */
export function readHeader(file: Uint8Array): BackupHeader {
  if (file.length < MAGIC.length || !equal(file.subarray(0, MAGIC.length), MAGIC)) throw new BackupError('not_backup');
  if (file.length < HEADER_LENGTH + 16) throw new BackupError('corrupt', 'too short');
  const version = file[6]!;
  if (!equal(file.subarray(56, 64), sha256(file.subarray(0, 56)).subarray(0, 8))) throw new BackupError('corrupt', 'header');
  if (version > FORMAT_VERSION) throw new BackupError('newer_version');
  if (version < 1) throw new BackupError('corrupt', 'version');
  const kdf = file[7]!;
  if (kdf !== KDF_NONE && kdf !== KDF_PBKDF2_SHA256) throw new BackupError('newer_version', 'kdf');
  const iterations = new DataView(file.buffer, file.byteOffset, file.byteLength).getUint32(8, false);
  if (kdf !== KDF_NONE && iterations < 1) throw new BackupError('corrupt', 'iterations');
  return { version, kdf, iterations, salt: file.slice(12, 12 + SALT_LEN), nonce: file.slice(28, 28 + NONCE_LEN), check: file.slice(40, 40 + CHECK_LEN) };
}

export const needsPassword = (file: Uint8Array) => readHeader(file).kdf !== KDF_NONE;

/** Header + the zip as is (no password). */
export function wrapPlain(zip: Uint8Array): Uint8Array {
  const out = new Uint8Array(HEADER_LENGTH + zip.length);
  out.set(writeHeader(null, null), 0);
  out.set(zip, HEADER_LENGTH);
  return out;
}

/** Encrypts `plain` (the zip) with a fresh random nonce (JS; the reference for tests). */
export function seal(plain: Uint8Array, k: BackupKey, rng: Rng): Uint8Array {
  const header = writeHeader(k, rng(NONCE_LEN));
  return concatBytes(header, gcm(k.key, header.subarray(28, 28 + NONCE_LEN), header).encrypt(plain));
}

/** `seal` through the installed codec (native AES-GCM on the phone, off the JS thread). Same bytes as `seal`. */
export async function sealAsync(plain: Uint8Array, k: BackupKey, rng: Rng): Promise<Uint8Array> {
  const header = writeHeader(k, rng(NONCE_LEN));
  const sealed = await codec().gcmSeal(k.key, header.slice(28, 28 + NONCE_LEN), header, plain);
  const out = new Uint8Array(HEADER_LENGTH + sealed.length);
  out.set(header, 0);
  out.set(sealed, HEADER_LENGTH);
  return out;
}

/** The password's key for this file; 'wrong_password' when it doesn't match the file's key check. */
export async function keyForFile(file: Uint8Array, password: string): Promise<BackupKey> {
  const h = readHeader(file);
  if (h.kdf === KDF_NONE) throw new BackupError('corrupt', 'no password on this file');
  const k = await deriveKey(password, h.salt, h.iterations, h.kdf);
  if (!equal(keyCheck(k.key), h.check)) throw new BackupError('wrong_password');
  return k;
}

/** Decrypts with a key that passed the key check (JS); a failed tag means the data was damaged. */
export function open(file: Uint8Array, k: BackupKey): Uint8Array {
  const h = readHeader(file);
  if (!equal(keyCheck(k.key), h.check)) throw new BackupError('wrong_password');
  try {
    return gcm(k.key, h.nonce, file.subarray(0, HEADER_LENGTH)).decrypt(file.subarray(HEADER_LENGTH));
  } catch {
    throw new BackupError('corrupt', 'tag');
  }
}

/**
 * The zip inside a file: as is without a password, decrypted (codec) with one. Throws password_needed /
 * wrong_password / corrupt / not_backup / newer_version.
 */
export async function unwrap(file: Uint8Array, password: string | null): Promise<Uint8Array> {
  const h = readHeader(file);
  if (h.kdf === KDF_NONE) return file.subarray(HEADER_LENGTH);
  if (!password) throw new BackupError('password_needed');
  const k = await keyForFile(file, password);
  const plain = await codec().gcmOpen(k.key, h.nonce, file.slice(0, HEADER_LENGTH), file.subarray(HEADER_LENGTH));
  if (!plain) throw new BackupError('corrupt', 'tag');
  return plain;
}
