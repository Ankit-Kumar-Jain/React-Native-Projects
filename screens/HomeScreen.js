import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { HomeAppBar } from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';
import Chip from '../components/Chip';
import CarouselCard from '../components/CarouselCard';
import SectionHeader from '../components/SectionHeader';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';

import { colors, fonts, radii, spacing } from '../theme';
import { genres, featured, trending, topRated, action } from '../data/mockData';

const HomeScreen = ({ navigation }) => {
  const [activeGenre, setActiveGenre] = useState('All');

  const goToDetail = (movie) =>
    navigation.navigate('MovieDetail', { movie });

  const renderRow = (sectionTitle, items) => (
    <View style={styles.section}>
      <SectionHeader title={sectionTitle} onActionPress={() => {}} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.rowContent}
      >
        {items.map((item) => (
          <CarouselCard
            key={item.id}
            title={item.title}
            meta={item.meta}
            poster={item.poster}
            onPress={() => goToDetail(item)}
          />
        ))}
      </ScrollView>
    </View>
  );

  return (
    <View style={styles.root}>
      <HomeAppBar onNotificationsPress={() => {}} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Genre chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
          style={styles.chipsScroll}
        >
          {genres.map((g) => (
            <Chip
              key={g}
              label={g}
              active={g === activeGenre}
              onPress={() => setActiveGenre(g)}
              style={styles.chipSpacing}
            />
          ))}
        </ScrollView>

        {/* Featured hero */}
        <View style={styles.hero}>
          <Image source={{ uri: featured.backdrop }} style={styles.heroImage} />
          <LinearGradient
            colors={['rgba(19,19,19,0)', 'rgba(19,19,19,0.4)', colors.surface]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroBody}>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>{featured.badge}</Text>
            </View>
            <Text style={styles.heroTitle}>{featured.title}</Text>
            <Text numberOfLines={2} style={styles.heroSynopsis}>
              {featured.synopsis}
            </Text>
            <View style={styles.heroActions}>
              <PrimaryButton
                label="Watch Now"
                icon="play-arrow"
                fullWidth={false}
                style={styles.heroPrimary}
                onPress={() => goToDetail(featured)}
              />
              <SecondaryButton
                label="Details"
                fullWidth={false}
                style={styles.heroSecondary}
                onPress={() => goToDetail(featured)}
              />
            </View>
          </View>
        </View>

        {renderRow('Trending Now', trending)}
        {renderRow('Top Rated', topRated)}
        {renderRow('Action', action)}

        <View style={styles.loadingMore}>
          <ActivityIndicator color={colors.primary} size="small" />
          <Text style={styles.loadingText}>Loading more content</Text>
        </View>
      </ScrollView>

      <BottomNavBar active="Home" />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 140 },

  chipsScroll: { marginBottom: spacing.xl },
  chips: { paddingHorizontal: spacing.xl, gap: spacing.sm },
  chipSpacing: { marginRight: spacing.sm },

  hero: {
    marginHorizontal: spacing.xl,
    marginBottom: spacing.xxl,
    height: 420,
    borderRadius: radii.xl,
    overflow: 'hidden',
    backgroundColor: colors.surfaceContainerLowest,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    opacity: 0.65,
    resizeMode: 'cover',
  },
  heroBody: {
    position: 'absolute',
    bottom: spacing.xl,
    left: spacing.xl,
    right: spacing.xl,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radii.sm,
    marginBottom: spacing.md,
  },
  heroBadgeText: {
    color: colors.onPrimaryContainer,
    fontFamily: fonts.bodySemiBold,
    fontSize: 10,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: colors.onSurface,
    fontFamily: fonts.headlineExtraBold,
    fontSize: 44,
    letterSpacing: -1.5,
    lineHeight: 46,
    marginBottom: spacing.md,
  },
  heroSynopsis: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    marginBottom: spacing.xl,
  },
  heroActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  heroPrimary: {
    paddingHorizontal: spacing.xl,
  },
  heroSecondary: {
    paddingHorizontal: spacing.xl,
  },

  section: {
    marginBottom: spacing.xxl,
  },
  rowContent: {
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },

  loadingMore: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
    opacity: 0.4,
  },
  loadingText: {
    marginLeft: spacing.md,
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodySemiBold,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
});

export default HomeScreen;
