import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';

import { colors, fonts, radii, shadows, spacing } from '../theme';
import RatingBadge from './RatingBadge';

// Vertical poster card used on the Watchlist (populated) screen.
// Includes rating badge, year + genres meta, "Details" CTA, and an
// optional remove button.
const PosterCard = ({
  title,
  year,
  genres,
  rating,
  poster,
  onPress,
  onRemove,
  onDetailsPress,
}) => (
  <View style={styles.card}>
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={styles.imageWrap}>
      <Image source={{ uri: poster }} style={styles.image} />
      <LinearGradient
        colors={['rgba(14,14,14,0)', 'rgba(14,14,14,0.85)']}
        style={StyleSheet.absoluteFill}
      />
      {rating ? <RatingBadge value={rating} style={styles.ratingBadge} /> : null}
    </TouchableOpacity>

    <View style={styles.body}>
      <View style={styles.titleRow}>
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
        {onRemove ? (
          <TouchableOpacity onPress={onRemove} accessibilityLabel="Remove from watchlist">
            <MaterialIcons name="close" size={18} color={colors.onSurfaceVariant} />
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.meta}>{year}</Text>
        <View style={styles.dot} />
        <Text style={styles.meta}>{genres}</Text>
      </View>

      <TouchableOpacity
        onPress={onDetailsPress || onPress}
        activeOpacity={0.85}
        style={styles.detailsBtn}
      >
        <Text style={styles.detailsLabel}>Details</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radii.lg,
    overflow: 'hidden',
    ...shadows.card,
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 2 / 3,
    backgroundColor: colors.surfaceContainerHighest,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  ratingBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  body: {
    padding: spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  title: {
    flex: 1,
    color: colors.onSurface,
    fontFamily: fonts.headlineBold,
    fontSize: 15,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  meta: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyRegular,
    fontSize: 11,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.outlineVariant,
  },
  detailsBtn: {
    paddingVertical: 8,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceContainerHighest,
    borderWidth: 1,
    borderColor: 'rgba(91,64,62,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsLabel: {
    color: colors.onSurface,
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
  },
});

export default PosterCard;
