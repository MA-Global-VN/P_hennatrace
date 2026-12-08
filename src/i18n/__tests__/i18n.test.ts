import i18n, { t } from '..';
import { namespaces, resources } from '../resources';

describe('i18n (English)', () => {
  it('is ready synchronously with every namespace', () => {
    expect(i18n.isInitialized).toBe(true);
    expect(i18n.language).toBe('en');
    for (const ns of namespaces) expect(i18n.hasResourceBundle('en', ns)).toBe(true);
    expect(Object.keys(resources.en).sort()).toEqual([...namespaces].sort());
  });

  it('reads the default namespace and prefixed keys', () => {
    expect(t('tabs.library')).toBe('Library');
    expect(t('common:actions.save')).toBe('Save');
    expect(t('library:s04.title')).toBe('Design');
    expect(t('trace:s05.title')).toBe('Trace');
    expect(t('results:s11.title')).toBe('My henna');
    expect(t('settings:s14.title')).toBe('Backup & restore');
  });
});
