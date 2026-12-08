import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/theme';
import { Button, Chip, ChipRow, EmptyState, Icon, ICON_NAMES, ListGroup, ListRow, Note, PatternCard, Segmented, Tag, TraceButton, Txt } from '@/ui';

/** QA-ONLY (qa-ios/3a): S-02 Library stand-in that shows the 3A fonts, theme and kit for the iOS smoke screenshots. */
export default function LibraryScreen() {
  const { colors, fixed, space } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={{ backgroundColor: colors.paper }} contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: 24, gap: space[3] }}>
      <View style={{ paddingHorizontal: space[4], gap: 4 }}>
        <Txt variant="titleLg">Henna Trace</Txt>
        <Txt variant="display">Fraunces 600</Txt>
        <Txt>Figtree 400 — Pick a design. Prop your phone.</Txt>
        <Txt variant="label">Figtree 600 label</Txt>
        <Txt variant="heading">Figtree 700 heading</Txt>
        <Txt variant="overline" color="inkMuted">
          Overline 700
        </Txt>
      </View>
      <ChipRow>
        <Chip label="Filters" icon="filters" badge={3} onPress={() => {}} />
        <Chip label="All" onPress={() => {}} />
        <Chip label="Palm" selected onPress={() => {}} />
        <Chip label="Back of hand" onPress={() => {}} />
      </ChipRow>
      <View style={{ flexDirection: 'row', gap: space[3], paddingHorizontal: space[4] }}>
        <PatternCard
          style={{ flex: 1 }}
          name="Lotus Palm Bloom"
          meta="Palm · Easy · ~10 min"
          art={<Icon name="sparkle" size={64} color={colors.patternInk} />}
          favorite
          onToggleFavorite={() => {}}
          onPress={() => {}}
        />
        <View style={{ flex: 1, gap: space[2] }}>
          <Button label="Trace on hand" icon="hand" block />
          <Button variant="secondary" label="Practice on paper" icon="paper" block />
          <Tag label="~10 min" icon="clock" />
          <View style={{ flexDirection: 'row', gap: 8, backgroundColor: fixed.overlayBlack, padding: 6, borderRadius: 12 }}>
            <TraceButton icon="pin" accessibilityLabel="Pin" active />
            <TraceButton label="1×" accessibilityLabel="Zoom" />
          </View>
        </View>
      </View>
      <View style={{ paddingHorizontal: space[4] }}>
        <Segmented
          options={[
            { value: 'f', label: 'Favorites' },
            { value: 'm', label: 'My designs' },
          ]}
          value="f"
          onChange={() => {}}
        />
      </View>
      <ListGroup>
        <ListRow icon="hand" title="Default mode" value="Hand" chevron onPress={() => {}} />
        <ListRow icon="sun" title="Keep screen on while tracing" switchValue onSwitch={() => {}} />
      </ListGroup>
      <View style={{ paddingHorizontal: space[4] }}>
        <Note icon="camera">We’ll ask for the camera when you start tracing.</Note>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, paddingHorizontal: space[4] }}>
        {ICON_NAMES.map((n) => (
          <Icon key={n} name={n} size={22} color={colors.ink} />
        ))}
      </View>
      <EmptyState icon="heart" title="No favorites yet" body="Tap ♡ on any design to keep it here." />
    </ScrollView>
  );
}
