import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { BrandAppBar } from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';
import PrimaryButton from '../components/PrimaryButton';

import { colors, fonts, radii, spacing } from '../theme';
import { profile } from '../data/mockData';

const WatchlistEmptyScreen = ({ navigation }) => (
  <View style={styles.root}>
    <BrandAppBar
      avatarUri={profile.avatar}
      showSearch
      onSearchPress={() => navigation.navigate('Search')}
    />

    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Editorial header — typography matches the populated Watchlist screen */}
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Your Collection</Text>
        <Text style={styles.headline}>My Watchlist</Text>
        <Text style={styles.counter}>0 titles</Text>
      </View>

      {/* Centered empty state */}
      <View style={styles.empty}>
        <View style={styles.glow} />
        <View style={styles.iconRing}>
          <MaterialIcons name="bookmark-border" size={86} color={colors.secondaryContainer} />
        </View>
        <Text style={styles.title}>Your watchlist is empty</Text>
        <Text style={styles.body}>
          Save movies and shows you want to watch later and they'll appear here
        </Text>
        <PrimaryButton
          label="Browse Trending Now"
          onPress={() => navigation.navigate('Home')}
          style={styles.cta}
        />
      </View>

      {/* Ghost recommendations */}
      <View style={styles.ghostBlock}>
        <Text style={styles.ghostTitle}>Popular Recommendations</Text>
        <View style={styles.ghostGrid}>
          {[0, 1].map((i) => (
            <View key={i} style={styles.ghostCard} />
          ))}
        </View>
      </View>
    </ScrollView>

    <BottomNavBar active="Watchlist" />
  </View>
);

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing.lg, paddingBottom: 140 },

  header: { marginTop: spacing.lg, marginBottom: spacing.xxl },
  eyebrow: {
    color: colors.primary,
    fontFamily: fonts.headlineBold,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  headline: {
    color: colors.onSurface,
    fontFamily: fonts.headlineExtraBold,
    fontSize: 38,
    letterSpacing: -1.5,
    lineHeight: 42,
  },
  counter: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    marginTop: 4,
  },

  empty: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxxl,
    position: 'relative',
  },
  glow: {
    position: 'absolute',
    top: '20%',
    width: 280,
    height: 280,
    borderRadius: 9999,
    backgroundColor: 'rgba(130,38,37,0.18)',
    opacity: 0.6,
  },
  iconRing: {
    padding: spacing.xl,
    borderRadius: 9999,
    backgroundColor: 'rgba(28,27,27,0.3)',
    borderWidth: 1,
    borderColor: 'rgba(91,64,62,0.1)',
    marginBottom: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: colors.onSurface,
    fontFamily: fonts.headlineBold,
    fontSize: 22,
    letterSpacing: -0.4,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  body: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginBottom: spacing.xxl,
    maxWidth: 320,
  },
  cta: {
    width: '100%',
    maxWidth: 360,
  },

  ghostBlock: { marginTop: spacing.xxl, opacity: 0.2 },
  ghostTitle: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.headlineBold,
    fontSize: 11,
    letterSpacing: 2.5,
    textTransform: 'uppercase',
    marginBottom: spacing.lg,
  },
  ghostGrid: { flexDirection: 'row', gap: spacing.lg },
  ghostCard: {
    flex: 1,
    aspectRatio: 2 / 3,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceContainerHighest,
  },
});

export default WatchlistEmptyScreen;
