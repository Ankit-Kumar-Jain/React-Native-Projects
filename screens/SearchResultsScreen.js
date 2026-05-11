import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { BrandAppBar } from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';
import SearchInput from '../components/SearchInput';

import { colors, fonts, radii, spacing } from '../theme';
import { profile, sciFiResults } from '../data/mockData';

// Two-column poster grid for search results.
// We render the grid as paired rows to keep the StyleSheet API simple
// and avoid pulling in an extra FlatList configuration just for spacing.
const SearchResultsScreen = ({ navigation, route }) => {
  const query = route.params?.query ?? 'Sci-Fi';

  const goToDetail = (movie) =>
    navigation.navigate('MovieDetail', { movie });

  const rows = [];
  for (let i = 0; i < sciFiResults.length; i += 2) {
    rows.push(sciFiResults.slice(i, i + 2));
  }

  return (
    <View style={styles.root}>
      <BrandAppBar avatarUri={profile.avatar} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <SearchInput value={query} onChangeText={() => {}} editable={false} />
        <Text style={styles.counter}>
          {sciFiResults.length} results for '{query}'
        </Text>

        <View style={styles.grid}>
          {rows.map((row, idx) => (
            <View key={idx} style={styles.row}>
              {row.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.cell}
                  activeOpacity={0.85}
                  onPress={() => goToDetail(item)}
                >
                  <View style={styles.posterWrap}>
                    <Image source={{ uri: item.poster }} style={styles.poster} />
                  </View>
                  <Text numberOfLines={1} style={styles.title}>{item.title}</Text>
                  <Text style={styles.year}>{item.year}</Text>
                </TouchableOpacity>
              ))}
              {row.length < 2 ? <View style={styles.cell} /> : null}
            </View>
          ))}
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

  counter: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    letterSpacing: 0.4,
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },

  grid: {},
  row: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginBottom: spacing.xl,
  },
  cell: { flex: 1 },
  posterWrap: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: radii.lg,
    overflow: 'hidden',
    backgroundColor: colors.surfaceContainerHighest,
    marginBottom: spacing.sm,
  },
  poster: { width: '100%', height: '100%' },
  title: {
    color: colors.onSurface,
    fontFamily: fonts.headlineBold,
    fontSize: 14,
  },
  year: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    marginTop: 2,
  },
});

export default SearchResultsScreen;
