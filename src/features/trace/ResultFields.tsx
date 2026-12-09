/**
 * The result fields of S-08 / S-09 (mockup `saveForm`): For (Me + names used + "Someone else"), Occasion (6 chips),
 * Drawn on (Hand / Paper / Other), Date (today, never later), Note (≤ 500). Lane 3D has the same form for S-12
 * (src/features/results/ResultForm.tsx, with a calendar) — TODO(merge 3D): switch to it once it is on dev.
 */
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { addDays, localDate } from '@/domain/dates';
import { charCount, DRAWN_ON, MAX_NOTE_LENGTH, MAX_PERSON_LENGTH, RESULT_OCCASIONS, type ResultDraft } from '@/domain/results';
import type { DrawnOn } from '@/domain/types';
import { t } from '@/i18n';
import { useTheme } from '@/theme';
import { Chip, ChipRow, Icon, Segmented, TextField, Txt, type IconName } from '@/ui';

const DRAWN_ICON: Record<DrawnOn, IconName | undefined> = { hand: 'hand', paper: 'paper', other: undefined };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "8 Dec 2026". */
export function dateLabel(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[(m ?? 1) - 1]} ${y}`;
}

export function ResultFields({
  draft,
  onChange,
  people,
  today = localDate(new Date()),
}: {
  draft: ResultDraft;
  onChange: (d: ResultDraft) => void;
  people: readonly string[];
  today?: string;
}) {
  const { colors, radius, space } = useTheme();
  const set = (patch: Partial<ResultDraft>) => onChange({ ...draft, ...patch });
  const typedNew = draft.person !== '' && !people.some((p) => p.toLowerCase() === draft.person.trim().toLowerCase());
  const [typing, setTyping] = useState(typedNew);
  const canNext = draft.date < today;

  return (
    <View style={{ gap: space[4] }}>
      <View style={styles.field}>
        {typing ? null : <Txt variant="label">{t('trace:form.for')}</Txt>}
        {typing ? (
          <TextField
            label={t('trace:form.for')}
            accessibilityLabel={t('trace:form.for')}
            autoFocus
            defaultValue={draft.person}
            onChangeText={(person) => set({ person })}
            placeholder={t('trace:form.personPlaceholder')}
            maxLength={MAX_PERSON_LENGTH + 10}
            error={charCount(draft.person) > MAX_PERSON_LENGTH ? t('trace:form.tooLong', { max: MAX_PERSON_LENGTH }) : undefined}
            testID="person-input"
          />
        ) : null}
        <ChipRow wrap>
          {people.map((p) => (
            <Chip
              key={p}
              label={p}
              selected={draft.person.trim().toLowerCase() === p.toLowerCase()}
              onPress={() => {
                setTyping(false);
                set({ person: draft.person.trim().toLowerCase() === p.toLowerCase() ? '' : p });
              }}
              testID={`person-${p}`}
            />
          ))}
          {!typing ? (
            <Chip
              label={t('trace:form.someoneElse')}
              icon="plus"
              onPress={() => {
                setTyping(true);
                set({ person: '' });
              }}
              testID="person-new"
            />
          ) : null}
        </ChipRow>
      </View>

      <View style={styles.field}>
        <Txt variant="label">{t('trace:form.occasion')}</Txt>
        <ChipRow wrap>
          {RESULT_OCCASIONS.map((o) => (
            <Chip
              key={o}
              label={t(`trace:form.occasions.${o}`)}
              selected={draft.occasion === o}
              onPress={() => set({ occasion: draft.occasion === o ? null : o })}
              testID={`occasion-${o}`}
            />
          ))}
        </ChipRow>
      </View>

      <View style={styles.field}>
        <Txt variant="label">{t('trace:form.drawnOn')}</Txt>
        <Segmented<DrawnOn | ''>
          accessibilityLabel={t('trace:form.drawnOn')}
          options={DRAWN_ON.map((d) => ({ value: d, label: t(`trace:form.drawn.${d}`), icon: DRAWN_ICON[d] }))}
          value={draft.drawnOn ?? ''}
          onChange={(v) => set({ drawnOn: v === '' ? null : v })}
        />
      </View>

      <View style={styles.field}>
        <Txt variant="label">{t('trace:form.date')}</Txt>
        <View style={[styles.date, { borderColor: colors.lineStrong, borderRadius: radius.md, backgroundColor: colors.paperRaised }]}>
          <Pressable
            testID="date-prev"
            onPress={() => set({ date: addDays(draft.date, -1) })}
            accessibilityRole="button"
            accessibilityLabel={t('trace:form.prevDay')}
            style={styles.dateBtn}
          >
            <Icon name="chevL" size={22} color={colors.ink} />
          </Pressable>
          <View style={styles.dateMid}>
            <Icon name="calendar" size={20} color={colors.inkMuted} />
            <Txt testID="date-value">{dateLabel(draft.date)}</Txt>
          </View>
          <Pressable
            testID="date-next"
            disabled={!canNext}
            onPress={() => set({ date: addDays(draft.date, 1) })}
            accessibilityRole="button"
            accessibilityLabel={t('trace:form.nextDay')}
            accessibilityState={{ disabled: !canNext }}
            style={[styles.dateBtn, { opacity: canNext ? 1 : 0.3 }]}
          >
            <Icon name="chevR" size={22} color={colors.ink} />
          </Pressable>
        </View>
      </View>

      <TextField
        label={t('trace:form.note')}
        defaultValue={draft.note}
        onChangeText={(note) => set({ note })}
        placeholder={t('trace:form.notePlaceholder')}
        multiline
        maxLength={MAX_NOTE_LENGTH + 50}
        error={charCount(draft.note) > MAX_NOTE_LENGTH ? t('trace:form.tooLong', { max: MAX_NOTE_LENGTH }) : undefined}
        testID="note-input"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 8 },
  date: { minHeight: 52, borderWidth: 1, flexDirection: 'row', alignItems: 'center' },
  dateBtn: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  dateMid: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
});
