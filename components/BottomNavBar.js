import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';

import { colors, fonts, radii, shadows, spacing } from '../theme';

const TABS = [
  { key: 'Home', label: 'Home', icon: 'home', route: 'Home' },
  { key: 'Search', label: 'Search', icon: 'search', route: 'Search' },
  { key: 'Watchlist', label: 'Watchlist', icon: 'bookmark', route: 'Watchlist' },
  { key: 'Profile', label: 'Profile', icon: 'person', route: 'Profile' },
];

// Glassmorphic bottom navigation. The active tab is shown in coral with a slight scale
// bump and a filled icon, matching the Stitch mockups.
const BottomNavBar = ({ active, disabled = ['Profile'] }) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const handlePress = (tab) => {
    if (disabled.includes(tab.key)) return;
    if (active === tab.key) return;
    navigation.navigate(tab.route);
  };

  return (
    <BlurView
      intensity={Platform.OS === 'android' ? 60 : 40}
      tint="dark"
      experimentalBlurMethod="dimezisBlurView"
      style={[styles.container, { paddingBottom: Math.max(insets.bottom, spacing.md) }, shadows.bottomNav]}
    >
      {TABS.map((tab) => {
        const isActive = tab.key === active;
        const isDisabled = disabled.includes(tab.key);
        const tintColor = isActive
          ? colors.brand
          : colors.inactiveTab;
        const opacity = isActive ? 1 : isDisabled ? 0.4 : colors.inactiveTabOpacity;

        return (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, isActive && styles.tabActive]}
            onPress={() => handlePress(tab)}
            activeOpacity={0.7}
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: isActive, disabled: isDisabled }}
            disabled={isDisabled}
          >
            <MaterialIcons
              name={tab.icon}
              size={24}
              color={tintColor}
              style={{ opacity }}
            />
            <Text style={[styles.label, { color: tintColor, opacity }]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </BlurView>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: 'rgba(19,19,19,0.7)',
    borderTopLeftRadius: radii.md,
    borderTopRightRadius: radii.md,
    zIndex: 50,
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  tabActive: {
    transform: [{ scale: 1.1 }],
  },
  label: {
    marginTop: 4,
    fontFamily: fonts.bodyMedium,
    fontSize: 10,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
});

export default BottomNavBar;
