import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { colors, fonts, radii, spacing } from '../theme';

const RatingBadge = ({ value, style }) => (
  <View style={[styles.badge, style]}>
    <MaterialIcons name="star" size={12} color={colors.primary} />
    <Text style={styles.value}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(14,14,14,0.8)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radii.sm,
    gap: 4,
  },
  value: {
    color: colors.primary,
    fontFamily: fonts.bodySemiBold,
    fontSize: 10,
  },
});

export default RatingBadge;
