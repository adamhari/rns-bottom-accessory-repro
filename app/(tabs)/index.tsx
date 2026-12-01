import { use } from 'react';
import { Button, ScrollView, StyleSheet, Text } from 'react-native';
import { AccessoryVisibility } from './_layout';

const ROWS = Array.from({ length: 60 }, (_, index) => index + 1);

export default function Home() {
  const { show } = use(AccessoryVisibility);
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
      <Text style={styles.hint}>
        Scroll down so the tab bar minimizes and the accessory goes inline (green), then tap it to
        hide it. While it animates out it shows the regular (red) content.
      </Text>
      <Button title="Show accessory" onPress={show} />
      {ROWS.map((row) => (
        <Text key={row} style={styles.row}>
          Row {row}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12 },
  hint: { fontSize: 17, fontWeight: '600' },
  row: { fontSize: 17, paddingVertical: 8 },
});
