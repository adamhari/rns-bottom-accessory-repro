import { NativeTabs } from 'expo-router/native-tabs';
import { createContext, use, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

export const AccessoryVisibility = createContext({ show: () => {}, hide: () => {} });

// Each copy is filled with its own color so it is obvious which one the
// accessory is showing: green for inline, red for regular.
function Accessory() {
  const inline = NativeTabs.BottomAccessory.usePlacement() === 'inline';
  const { hide } = use(AccessoryVisibility);
  return (
    <Pressable style={[styles.fill, inline ? styles.inline : styles.regular]} onPress={hide}>
      <Text style={styles.label} numberOfLines={1}>
        {inline ? 'INLINE · tap to hide' : 'REGULAR · tap to hide'}
      </Text>
    </Pressable>
  );
}

export default function TabsLayout() {
  const [hidden, setHidden] = useState(false);
  return (
    <AccessoryVisibility value={{ show: () => setHidden(false), hide: () => setHidden(true) }}>
      <NativeTabs
        minimizeBehavior="onScrollDown"
        unstable_nativeProps={{ ios: { bottomAccessoryHidden: hidden } }}
      >
        <NativeTabs.BottomAccessory>
          <Accessory />
        </NativeTabs.BottomAccessory>
        <NativeTabs.Trigger name="index">
          <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf="house" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="settings">
          <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf="gear" />
        </NativeTabs.Trigger>
      </NativeTabs>
    </AccessoryVisibility>
  );
}

const styles = StyleSheet.create({
  fill: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  inline: { backgroundColor: '#1f9d55' },
  regular: { backgroundColor: '#d62d20' },
  label: { color: 'white', fontWeight: '700' },
});
