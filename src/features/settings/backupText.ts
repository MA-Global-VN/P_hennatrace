/** S-14 wording (pure; tested): error toast for a BackupError code, progress per step, "About 152 MB". */
import type { BackupErrorCode } from '@/backup/format';
import type { BackupStep } from '@/backup/service';
import { t } from '@/i18n';
import { formatBytes } from '@/services/housekeeping';

const CODES: readonly BackupErrorCode[] = ['no_space', 'wrong_password', 'password_needed', 'not_backup', 'newer_version', 'corrupt'];

/** Any thrown value → the toast text. Unknown errors say nothing changed (backup and restore never half-write). */
export function backupErrorText(e: unknown, during: 'backup' | 'restore'): string {
  const code = (e as { code?: unknown } | null)?.code;
  if (typeof code === 'string' && (CODES as readonly string[]).includes(code)) {
    if (code === 'no_space' && during === 'restore') return t('settings:s14.error.no_space_restore');
    return t(`settings:s14.error.${code as BackupErrorCode}`);
  }
  return t('settings:s14.error.failed');
}

export const isWrongPassword = (e: unknown) => {
  const code = (e as { code?: unknown } | null)?.code;
  return code === 'wrong_password' || code === 'password_needed';
};

export const stepText = (s: BackupStep) => t(`settings:s14.step.${s}`);

/** Bar position for each step (the service reports steps, not bytes). */
export const STEP_PROGRESS: Record<BackupStep, number> = { packing: 0.35, encrypting: 0.75, reading: 0.2, checking: 0.45, restoring: 0.8 };

export const aboutText = (bytes: number) => t('settings:s14.about', { size: formatBytes(bytes) });
