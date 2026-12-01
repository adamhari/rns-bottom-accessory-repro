# Bottom accessory shows its regular content while an inline accessory hides

Minimal reproduction for [software-mansion/react-native-screens#5404](https://github.com/software-mansion/react-native-screens/issues/5404).

On iOS 26+, hiding a tab bar bottom accessory (`bottomAccessoryHidden`) while it sits inline beside a minimized tab bar shows its **regular** content inside the inline capsule for as long as it animates out.

The accessory here fills each copy with its own color, so it's clear which one is on screen: green for `inline`, red for `regular`.

| Before (react-native-screens 4.30.1) | After (with the fix in `patches/`) |
| --- | --- |
| ![The inline capsule turns red while it hides](media/before.gif) | ![The inline capsule stays green while it hides](media/after.gif) |

Both GIFs are slowed down 3×.

## Steps

1. `npm install`
2. `npx expo run:ios` on an iOS 26+ simulator
3. Scroll the Home tab down until the tab bar minimizes and the accessory goes inline (green).
4. Tap the accessory to hide it (`bottomAccessoryHidden: true`). While UIKit animates it out, the capsule shows the red regular content.

"Show accessory" at the top of Home brings it back.

## Cause

While it animates the accessory out, UIKit reports `UITabAccessoryEnvironmentNone` on it ("not in an active tab accessory environment") with the accessory still laid out inline. `RNSTabsBottomAccessoryHelper -handleContentViewVisibilityForEnvironmentIfNeeded` treats every environment other than `Inline` as regular, so it swaps in the regular content view.

## Fix

The `with-fix` branch applies [`patches/react-native-screens+4.30.1.patch`](https://github.com/adamhari/rns-bottom-accessory-repro/blob/with-fix/patches/react-native-screens%2B4.30.1.patch) with patch-package. The helper remembers the last `Regular` or `Inline` environment and keeps showing that copy through `None` and `Unspecified`, which carry no placement.

## Versions

- react-native-screens 4.30.1
- expo-router 58.0.33, Expo SDK 58
- React Native 0.88.1 (new architecture), Hermes
- iPhone 17e simulator, iOS 27.2
