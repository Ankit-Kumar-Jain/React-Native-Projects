import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

import { colors, fonts, radii, shadows } from '../theme';

// 160x240 horizontal-row poster card used on the Home screen carousels.
const CarouselCard = ({ title, meta, poster, onPress }) => (
  <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={styles.card}>
    <View style={[styles.imageWrap, shadows.card]}>
      <Image source={{ uri: poster }} style={styles.image} />
    </View>
    <Text numberOfLines={1} style={styles.title}>
      {title}
    </Text>
    <Text numberOfLines={1} style={styles.meta}>
      {meta}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    width: 140,
  },
  imageWrap: {
    width: 140,
    height: 210,
    borderRadius: radii.lg,
    overflow: 'hidden',
    backgroundColor: colors.surfaceContainerLow,
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  title: {
    color: colors.onSurface,
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
  },
  meta: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodyRegular,
    fontSize: 11,
    marginTop: 2,
  },
});

export default CarouselCard;
