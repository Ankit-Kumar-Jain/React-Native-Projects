import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { colors, fonts, spacing } from '../theme';

const SectionHeader = ({ title, action = 'See All', onActionPress, style }) => (
  <View style={[styles.row, style]}>
    <Text style={styles.title}>{title}</Text>
    {onActionPress ? (
      <TouchableOpacity onPress={onActionPress} accessibilityLabel={action}>
        <Text style={styles.action}>{action}</Text>
      </TouchableOpacity>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },
  title: {
    color: colors.onSurface,
    fontFamily: fonts.headlineBold,
    fontSize: 22,
    letterSpacing: -0.5,
  },
  action: {
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
  },
});

export default SectionHeader;
