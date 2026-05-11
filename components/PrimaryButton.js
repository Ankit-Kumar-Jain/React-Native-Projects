import React from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';

import { colors, fonts, radii, shadows, spacing } from '../theme';

// Primary CTA. `gradient` switches between solid coral and the brand gradient
// shown on the Movie Detail screen.
const PrimaryButton = ({
  label,
  onPress,
  icon,
  gradient = false,
  fullWidth = true,
  style,
}) => {
  const Wrapper = gradient ? LinearGradient : View;
  const wrapperProps = gradient
    ? {
        colors: [colors.primary, colors.primaryContainer],
        start: { x: 0, y: 0 },
        end: { x: 1, y: 1 },
      }
    : {};

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[fullWidth && styles.fullWidth, style]}
    >
      <Wrapper
        {...wrapperProps}
        style={[
          styles.base,
          !gradient && styles.solid,
          shadows.card,
        ]}
      >
        {icon ? (
          <MaterialIcons name={icon} size={20} color={colors.onPrimary} style={styles.icon} />
        ) : null}
        <Text style={styles.label}>{label}</Text>
      </Wrapper>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  fullWidth: { width: '100%' },
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.xl,
  },
  solid: {
    backgroundColor: colors.brand,
  },
  icon: {
    marginRight: spacing.sm,
  },
  label: {
    color: colors.onSurface,
    fontFamily: fonts.headlineBold,
    fontSize: 16,
    letterSpacing: 0.2,
  },
});

export default PrimaryButton;
