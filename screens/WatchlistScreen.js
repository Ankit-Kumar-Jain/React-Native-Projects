import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';

import { BrandAppBar } from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';
import PosterCard from '../components/PosterCard';

import { colors, fonts, radii, spacing } from '../theme';
import { profile, watchlist as initialWatchlist, watchlistSuggestions } from '../data/mockData';

const FILTERS = ['All', 'Movies', 'Series'];

// Populated Watchlist screen. The empty-state variant lives in WatchlistEmptyScreen.js.
// We render it conditionally (or return the empty screen) when items.length === 0.
const WatchlistScreen = ({ navigation }) => {
  const [items, setItems] = useState(initialWatchlist);
  const [filter, setFilter] = useState('All');

  const removeItem = (id) =>
    setItems((prev) => prev.filter((i) => i.id !== id));

  const goToDetail = (movie) =>
    navigation.navigate('MovieDetail', { movie });

  // Build paired rows for the 2-column grid.
  const rows = [];
  for (let i = 0; i < items.length; i += 2) {
    rows.push(items.slice(i, i + 2));
  }

  return (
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
        {/* Editorial header */}
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.eyebrow}>Your Collection</Text>
            <Text style={styles.headline}>My Watchlist</Text>
          </View>
          <View style={styles.filterPills}>
            {FILTERS.map((f) => {
              const active = f === filter;
              return (
                <TouchableOpacity
                  key={f}
                  onPress={() => setFilter(f)}
                  style={[styles.pill, active && styles.pillActive]}
                  activeOpacity={0.85}
                >
                  <Text style={[styles.pillLabel, active && styles.pillLabelActive]}>
                    {f}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Grid */}
        <View style={styles.grid}>
          {rows.map((row, idx) => (
            <View key={idx} style={styles.row}>
              {row.map((item) => (
                <View key={item.id} style={styles.cell}>
                  <PosterCard
                    title={item.title}
                    year={item.year}
                    genres={item.genres}
                    rating={item.rating}
                    poster={item.poster}
                    onPress={() => goToDetail(item)}
                    onRemove={() => removeItem(item.id)}
                  />
                </View>
              ))}
              {row.length < 2 ? <View style={styles.cell} /> : null}
            </View>
          ))}
        </View>

        {/* Suggestions */}
        <View style={styles.suggestions}>
          <View style={styles.suggestionsHeader}>
            <Text style={styles.suggestionsTitle}>Because you saved Neon Drift</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.suggestionRow}
          >
            {watchlistSuggestions.map((s) => (
              <TouchableOpacity key={s.id} style={styles.suggestionCard} activeOpacity={0.85}>
                <View style={styles.suggestionImageWrap}>
                  <Image source={{ uri: s.backdrop }} style={styles.suggestionImage} />
                </View>
                <Text style={styles.suggestionTitle}>{s.title}</Text>
                <Text style={styles.suggestionTag}>{s.tag}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      <BottomNavBar active="Watchlist" />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing.lg, paddingBottom: 140 },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    marginBottom: spacing.xxl,
    gap: spacing.lg,
  },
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

  filterPills: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceContainerLow,
    padding: 4,
    borderRadius: radii.md,
    gap: 4,
  },
  pill: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radii.sm,
  },
  pillActive: {
    backgroundColor: colors.secondaryContainer,
  },
  pillLabel: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
  },
  pillLabelActive: {
    color: colors.onSurface,
    fontFamily: fonts.bodySemiBold,
  },

  grid: {},
  row: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  cell: { flex: 1 },

  suggestions: { marginTop: spacing.xxl },
  suggestionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  suggestionsTitle: {
    color: colors.onSurface,
    fontFamily: fonts.headlineBold,
    fontSize: 17,
    letterSpacing: -0.4,
    flex: 1,
    marginRight: spacing.md,
  },
  viewAll: {
    color: colors.primary,
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
  },
  suggestionRow: { gap: spacing.lg, paddingRight: spacing.lg },
  suggestionCard: { width: 180 },
  suggestionImageWrap: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: radii.md,
    overflow: 'hidden',
    marginBottom: spacing.sm,
    backgroundColor: colors.surfaceContainerHighest,
  },
  suggestionImage: { width: '100%', height: '100%' },
  suggestionTitle: {
    color: colors.onSurface,
    fontFamily: fonts.headlineBold,
    fontSize: 13,
  },
  suggestionTag: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyRegular,
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: 2,
  },
});

export default WatchlistScreen;
