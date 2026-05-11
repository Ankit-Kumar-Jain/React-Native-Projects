import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';

import { DetailAppBar } from '../components/TopAppBar';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';

import { colors, fonts, radii, spacing } from '../theme';
import { movieDetail } from '../data/mockData';

const MovieDetailScreen = ({ navigation, route }) => {
  // route.params.movie is provided when navigating from a list, but
  // we always merge with `movieDetail` so there's something to render
  // even when the screen is opened directly.
  const movie = { ...movieDetail, ...(route.params?.movie || {}) };

  const [inWatchlist, setInWatchlist] = useState(false);

  const MetaPill = ({ icon, label, accent }) => (
    <View style={[styles.pill, accent && styles.pillAccent]}>
      {icon ? (
        <MaterialIcons
          name={icon}
          size={14}
          color={accent ? colors.secondary : colors.onSurfaceVariant}
          style={{ marginRight: 4 }}
        />
      ) : null}
      <Text style={[styles.pillText, accent && styles.pillTextAccent]}>{label}</Text>
    </View>
  );

  return (
    <View style={styles.root}>
      <DetailAppBar
        onBackPress={() => navigation.goBack()}
        onSharePress={() => {}}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <Image source={{ uri: movie.backdrop }} style={styles.heroImage} />
          <LinearGradient
            colors={['rgba(19,19,19,0)', colors.surface]}
            style={StyleSheet.absoluteFill}
          />
        </View>

        <View style={styles.body}>
          {/* Title + meta */}
          <Text style={styles.title}>{movie.title}</Text>
          <View style={styles.metaRow}>
            <MetaPill label={movie.year} />
            <MetaPill label={`${movie.rating} Rating`} icon="star" accent />
            <MetaPill label={movie.genre} />
            <MetaPill label={movie.runtime} />
          </View>

          {/* CTA */}
          <View style={styles.ctas}>
            {inWatchlist ? (
              <SecondaryButton
                label="In Watchlist"
                icon="bookmark"
                variant="outlined"
                onPress={() => setInWatchlist(false)}
              />
            ) : (
              <PrimaryButton
                label="Add to Watchlist"
                icon="bookmark-add"
                gradient
                onPress={() => setInWatchlist(true)}
              />
            )}
          </View>

          {/* Synopsis */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Synopsis</Text>
            <Text numberOfLines={4} style={styles.synopsis}>
              {movie.synopsis}
              <Text style={styles.readMore}>  Read more</Text>
            </Text>
          </View>

          {/* Cast */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Cast</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.castRow}
            >
              {movie.cast.map((c) => (
                <View key={c.id} style={styles.castItem}>
                  <Image source={{ uri: c.avatar }} style={styles.castAvatar} />
                  <Text style={styles.castName}>{c.name}</Text>
                  <Text style={styles.castCharacter}>{c.character}</Text>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* More like this */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>More Like This</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>See All</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.moreRow}
            >
              {movie.moreLikeThis.map((m) => (
                <TouchableOpacity key={m.id} style={styles.moreItem} activeOpacity={0.85}>
                  <View style={styles.moreImageWrap}>
                    <Image source={{ uri: m.poster }} style={styles.moreImage} />
                  </View>
                  <Text numberOfLines={1} style={styles.moreTitle}>{m.title}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  scroll: { flex: 1 },
  content: { paddingBottom: spacing.xxxl },

  hero: {
    height: 280,
    width: '100%',
    backgroundColor: colors.surfaceContainerLowest,
  },
  heroImage: { width: '100%', height: '100%', resizeMode: 'cover' },

  body: {
    paddingHorizontal: spacing.lg,
    marginTop: -spacing.xl,
  },

  title: {
    color: colors.onSurface,
    fontFamily: fonts.headlineExtraBold,
    fontSize: 34,
    letterSpacing: -1.2,
    textTransform: 'uppercase',
    marginBottom: spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    backgroundColor: colors.surfaceContainerHigh,
    borderRadius: radii.sm,
  },
  pillAccent: {
    backgroundColor: 'rgba(130,38,37,0.3)',
  },
  pillText: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
  },
  pillTextAccent: {
    color: colors.secondary,
    fontFamily: fonts.bodySemiBold,
  },

  ctas: { marginBottom: spacing.xxl },

  section: { marginBottom: spacing.xxl },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.onSurface,
    fontFamily: fonts.headlineBold,
    fontSize: 17,
    letterSpacing: -0.3,
    marginBottom: spacing.md,
  },
  seeAll: {
    color: colors.primary,
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
  },

  synopsis: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    lineHeight: 20,
  },
  readMore: {
    color: colors.onSurface,
    fontFamily: fonts.bodySemiBold,
  },

  castRow: { gap: spacing.lg, paddingRight: spacing.lg },
  castItem: { width: 64, alignItems: 'center' },
  castAvatar: {
    width: 64,
    height: 64,
    borderRadius: 9999,
    backgroundColor: colors.surfaceContainerHighest,
    borderWidth: 2,
    borderColor: 'rgba(91,64,62,0.2)',
    marginBottom: spacing.sm,
  },
  castName: {
    color: colors.onSurface,
    fontFamily: fonts.bodySemiBold,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 13,
  },
  castCharacter: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyRegular,
    fontSize: 10,
    textAlign: 'center',
  },

  moreRow: { gap: spacing.md, paddingRight: spacing.lg },
  moreItem: { width: 120 },
  moreImageWrap: {
    width: 120,
    height: 180,
    borderRadius: radii.lg,
    overflow: 'hidden',
    marginBottom: spacing.sm,
    backgroundColor: colors.surfaceContainerHighest,
  },
  moreImage: { width: '100%', height: '100%' },
  moreTitle: {
    color: colors.onSurface,
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
  },
});

export default MovieDetailScreen;
