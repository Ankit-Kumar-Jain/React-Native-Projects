import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { colors, fonts, radii, spacing } from '../theme';

// Two visual variants from the Stitch design:
// - "surface": glass-ish surface-container button (Home hero "Details")
// - "outlined": coral-outlined "In Watchlist" annotation state
const SecondaryButton = ({
  label,
  onPress,
  icon,
  variant = 'surface',
  fullWidth = true,
  style,
}) => {
  const isOutlined = variant === 'outlined';
  const tint = isOutlined ? colors.primary : colors.onSurface;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.base,
        isOutlined ? styles.outlined : styles.surface,
        fullWidth && styles.fullWidth,
        style,
      ]}
    >
      {icon ? (
        <MaterialIcons name={icon} size={18} color={tint} style={styles.icon} />
      ) : null}
      <Text style={[styles.label, { color: tint }]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  fullWidth: { width: '100%' },
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.xl,
  },
  surface: {
    backgroundColor: 'rgba(53,53,52,0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  outlined: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  icon: {
    marginRight: spacing.sm,
  },
  label: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
  },
});

export default SecondaryButton;
