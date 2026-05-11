import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';

import { BrandAppBar } from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';
import SearchInput from '../components/SearchInput';
import Chip from '../components/Chip';
import RatingBadge from '../components/RatingBadge';

import { colors, fonts, radii, spacing } from '../theme';
import {
  profile,
  recentSearches as initialRecent,
  searchTrendingFeatured,
  searchTrendingPosters,
} from '../data/mockData';

const SEARCH_GENRES = ['Action', 'Comedy', 'Sci-Fi', 'Drama', 'Horror', 'Documentary'];

const SearchScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [activeGenre, setActiveGenre] = useState('Action');
  const [recent, setRecent] = useState(initialRecent);

  const handleSubmit = () => {
    if (query.trim().length === 0) return;
    navigation.navigate('SearchResults', { query: query.trim() });
  };

  const handleGenrePress = (g) => {
    setActiveGenre(g);
    navigation.navigate('SearchResults', { query: g });
  };

  return (
    <View style={styles.root}>
      <BrandAppBar avatarUri={profile.avatar} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <SearchInput
          value={query}
          onChangeText={setQuery}
          onSubmit={handleSubmit}
        />

        {/* Genre chips */}
        <View style={styles.section}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}
          >
            {SEARCH_GENRES.map((g) => (
              <Chip
                key={g}
                label={g}
                active={g === activeGenre}
                onPress={() => handleGenrePress(g)}
                style={styles.chipSpacing}
              />
            ))}
          </ScrollView>
        </View>

        {/* Recent searches */}
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>Recent Searches</Text>
            <TouchableOpacity onPress={() => setRecent([])}>
              <Text style={styles.clearAll}>Clear All</Text>
            </TouchableOpacity>
          </View>
          {recent.length === 0 ? (
            <Text style={styles.emptyRecent}>No recent searches</Text>
          ) : (
            recent.map((term) => (
              <TouchableOpacity
                key={term}
                style={styles.recentRow}
                onPress={() => navigation.navigate('SearchResults', { query: term })}
              >
                <View style={styles.recentLeft}>
                  <MaterialIcons name="history" size={20} color={colors.onSurfaceVariant} />
                  <Text style={styles.recentText}>{term}</Text>
                </View>
                <TouchableOpacity
                  onPress={() => setRecent((prev) => prev.filter((t) => t !== term))}
                  hitSlop={10}
                >
                  <MaterialIcons name="close" size={18} color={colors.onSurfaceVariant} />
                </TouchableOpacity>
              </TouchableOpacity>
            ))
          )}
        </View>

        {/* Trending bento grid */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { marginBottom: spacing.lg }]}>
            Trending Now
          </Text>

          <TouchableOpacity activeOpacity={0.85} style={styles.featured}>
            <Image source={{ uri: searchTrendingFeatured.backdrop }} style={styles.featuredImage} />
            <LinearGradient
              colors={['transparent', 'rgba(14,14,14,0.9)']}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.featuredBody}>
              <View style={styles.featuredBadge}>
                <Text style={styles.featuredBadgeText}>{searchTrendingFeatured.badge}</Text>
              </View>
              <Text style={styles.featuredTitle}>{searchTrendingFeatured.title}</Text>
              <Text style={styles.featuredMeta}>{searchTrendingFeatured.meta}</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.posterGrid}>
            {searchTrendingPosters.map((p) => (
              <TouchableOpacity key={p.id} style={styles.posterItem} activeOpacity={0.85}>
                <View style={styles.posterImageWrap}>
                  <Image source={{ uri: p.poster }} style={styles.posterImage} />
                  <RatingBadge value={p.rating} style={styles.posterRating} />
                </View>
                <Text numberOfLines={1} style={styles.posterTitle}>{p.title}</Text>
                <Text style={styles.posterTag}>{p.tag}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <BottomNavBar active="Search" />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing.lg, paddingBottom: 140 },

  section: { marginTop: spacing.xl },

  chips: { gap: spacing.sm, paddingVertical: spacing.xs },
  chipSpacing: { marginRight: spacing.sm },

  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.onSurface,
    fontFamily: fonts.headlineBold,
    fontSize: 19,
    letterSpacing: -0.4,
  },
  clearAll: {
    color: colors.primary,
    fontFamily: fonts.bodySemiBold,
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },

  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
  },
  recentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  recentText: {
    color: colors.onSurface,
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
  },
  emptyRecent: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    paddingHorizontal: spacing.md,
  },

  featured: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: radii.lg,
    overflow: 'hidden',
    backgroundColor: colors.surfaceContainerLow,
    marginBottom: spacing.lg,
  },
  featuredImage: { width: '100%', height: '100%' },
  featuredBody: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
  },
  featuredBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radii.sm,
    marginBottom: spacing.sm,
  },
  featuredBadgeText: {
    color: colors.onPrimaryContainer,
    fontFamily: fonts.bodySemiBold,
    fontSize: 9,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  featuredTitle: {
    color: colors.onSurface,
    fontFamily: fonts.headlineExtraBold,
    fontSize: 22,
    letterSpacing: -0.5,
  },
  featuredMeta: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    marginTop: 2,
  },

  posterGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  posterItem: { flex: 1 },
  posterImageWrap: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: radii.lg,
    overflow: 'hidden',
    backgroundColor: colors.surfaceContainerHighest,
    marginBottom: spacing.sm,
    position: 'relative',
  },
  posterImage: { width: '100%', height: '100%' },
  posterRating: { position: 'absolute', top: 8, right: 8 },
  posterTitle: {
    color: colors.onSurface,
    fontFamily: fonts.headlineBold,
    fontSize: 14,
  },
  posterTag: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyRegular,
    fontSize: 11,
    marginTop: 2,
  },
});

export default SearchScreen;
