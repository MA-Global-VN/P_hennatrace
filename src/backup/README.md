# src/backup — S-14 Backup & restore (F-19, product.md §3.11; from A010 src/backup)

- `format.ts` — envelope: 64-byte header (magic `HNTBAK`, version, KDF id, PBKDF2-SHA256 cost, salt, nonce, key check,
  header checksum) + body. KDF id 0 = **no password** (body = the zip), 1 = password (AES-256-GCM, AAD = header).
  Errors: `not_backup` · `newer_version` · `corrupt` · `wrong_password` · `password_needed` · `no_space`.
  `BACKUP_KDF.iterations` is written into each file — TODO(A13) time it on the release build.
- `kdf.ts`, `codec.ts`, `zip.ts` — unchanged from A010: PBKDF2 / DEFLATE / CRC-32 / AES-GCM / SHA-256 in native
  `modules/hennatrace-crypto` once it reproduces fixed answers, else JS (fflate, @noble).
- `pack.ts` — zip: `manifest.json` (app `hennatrace`, schema = drizzle migrations count, SHA-256 of data.json and of every
  file) + `data.json` (repos/data `dumpJson`, minus this phone's own settings) + `files/designs/…`, `files/results/…`.
  Everything is checked before anything is written. `pack` (fflate, all JS) = the "old app" reference for tests.
- `service.ts` — `buildBackup` (password optional, "Include videos" off leaves videos, their thumbs and their result rows
  out), `estimateBackup` (S-14 "About 152 MB"), `inspectBackup` (needs a password?), `openBackup` (decrypt + check),
  `restoreBackup` (space check → staging folder → old folders moved aside, staged moved in → rows in one transaction →
  old folders deleted; any failure puts the old folders back; phone-only settings kept: onboarded, tips seen, last
  backup, sample flag). A bad file — or a restore killed at any write / move — never touches the data on the phone.
- expo-file-system 58: `File.write / move / copy`, `Directory.move / copy` are **Promises** — always awaited here
  (2026-12-09 data-loss fix; `asyncWrites.test.ts`; lint `@typescript-eslint/no-floating-promises`).
- `lastBackup.ts` — "Last backup" clamped to now when the clock went back (A010 B-02).
- `actions.ts` — S-14 buttons (`backUpToFolder`, `backUpAndShare` + `confirmShared`, `pickRestoreFile`, `open`, `restore`);
  `index.ts` binds them to the phone (`backupActions`, `useBackupStatus`, `backupEstimate`). `native.ts` — expo modules.
- No automatic weekly backup in 1.0 (no stored folder, no background task).
- Risk: the whole file is built in memory (as A010). With many long timelapse videos (hundreds of MB) this can run out of
  memory on a Galaxy A13 — measure with a large sample in Bước 3/4; a streaming native zip would be the fix.
