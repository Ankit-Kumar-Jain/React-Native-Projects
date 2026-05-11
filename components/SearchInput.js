import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { colors, fonts, radii, spacing } from '../theme';

const SearchInput = ({
  value,
  onChangeText,
  placeholder = 'Search movies, actors, directors...',
  editable = true,
  autoFocus = false,
  onSubmit,
  style,
}) => (
  <View style={[styles.wrap, style]}>
    <MaterialIcons
      name="search"
      size={20}
      color={colors.onSurfaceVariant}
      style={styles.icon}
    />
    <TextInput
      value={value}
      onChangeText={onChangeText}
      onSubmitEditing={onSubmit}
      returnKeyType="search"
      placeholder={placeholder}
      placeholderTextColor="rgba(228,189,186,0.5)"
      editable={editable}
      autoFocus={autoFocus}
      style={styles.input}
      selectionColor={colors.primary}
    />
  </View>
);

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.lg,
    height: 52,
  },
  icon: {
    marginRight: spacing.md,
  },
  input: {
    flex: 1,
    color: colors.onSurface,
    fontFamily: fonts.bodyRegular,
    fontSize: 15,
    paddingVertical: 0, // Android default vertical padding
  },
});

export default SearchInput;
