import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';

import { colors, fonts, spacing } from '../theme';

const Logo = ({ iconName = 'movie-filter' }) => (
  <View style={styles.brand}>
    <MaterialIcons name={iconName} size={24} color={colors.brand} />
    <Text style={styles.brandText}>StreamList</Text>
  </View>
);

// Header used on Home: logo + notifications (no avatar in the original mock).
export const HomeAppBar = ({ onNotificationsPress }) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
      <Logo iconName="movie" />
      <TouchableOpacity
        style={styles.iconButton}
        onPress={onNotificationsPress}
        accessibilityLabel="Notifications"
      >
        <MaterialIcons name="notifications" size={22} color={colors.onSurfaceVariant} />
      </TouchableOpacity>
    </View>
  );
};

// Brand header used on Watchlist + Search-style screens.
// `showSearch` toggles the leading search icon; `avatarUri` shows a round profile picture.
export const BrandAppBar = ({ avatarUri, showSearch = false, onSearchPress, onAvatarPress }) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
      <Logo iconName="movie-filter" />
      <View style={styles.rightCluster}>
        {showSearch && (
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onSearchPress}
            accessibilityLabel="Search"
          >
            <MaterialIcons name="search" size={22} color={colors.onSurfaceVariant} />
          </TouchableOpacity>
        )}
        {avatarUri ? (
          <TouchableOpacity onPress={onAvatarPress} accessibilityLabel="Profile">
            <Image source={{ uri: avatarUri }} style={styles.avatar} />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

// Translucent header for the immersive Movie/Show Detail screen.
export const DetailAppBar = ({ onBackPress, onSharePress }) => {
  const insets = useSafeAreaInsets();
  return (
    <BlurView
      intensity={40}
      tint="dark"
      style={[styles.detailHeader, { paddingTop: insets.top + spacing.xs }]}
    >
      <TouchableOpacity
        style={styles.iconButton}
        onPress={onBackPress}
        accessibilityLabel="Back"
      >
        <MaterialIcons name="arrow-back" size={22} color={colors.onSurface} />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.iconButton}
        onPress={onSharePress}
        accessibilityLabel="Share"
      >
        <MaterialIcons name="share" size={20} color={colors.onSurface} />
      </TouchableOpacity>
    </BlurView>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
    backgroundColor: colors.surface,
  },
  detailHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    backgroundColor: 'rgba(19,19,19,0.55)',
    zIndex: 50,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  brandText: {
    color: colors.brand,
    fontFamily: fonts.headlineExtraBold,
    fontSize: 20,
    letterSpacing: -0.5,
    textTransform: 'uppercase',
  },
  rightCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9999,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 9999,
    borderWidth: 2,
    borderColor: colors.outlineVariant,
    backgroundColor: colors.surfaceContainerHigh,
  },
});
