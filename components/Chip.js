import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

import { colors, fonts, spacing, radii } from '../theme';

const Chip = ({ label, active = false, onPress, style }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.8}
    style={[
      styles.base,
      active ? styles.active : styles.inactive,
      style,
    ]}
  >
    <Text style={[styles.label, active ? styles.activeLabel : styles.inactiveLabel]}>
      {label}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  active: {
    backgroundColor: colors.secondaryContainer,
  },
  inactive: {
    backgroundColor: colors.surfaceContainerLow,
    borderColor: 'rgba(91,64,62,0.1)',
  },
  label: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    letterSpacing: 0.3,
  },
  activeLabel: {
    color: colors.onSurface,
  },
  inactiveLabel: {
    color: colors.onSurfaceVariant,
  },
});

export default Chip;
