import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import SearchResultsScreen from '../screens/SearchResultsScreen';
import WatchlistScreen from '../screens/WatchlistScreen';
import WatchlistEmptyScreen from '../screens/WatchlistEmptyScreen';
import MovieDetailScreen from '../screens/MovieDetailScreen';

import { colors } from '../theme';

const Stack = createNativeStackNavigator();

// Custom NavigationContainer theme so React Navigation's surface colour
// matches the design system instead of the library default.
const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.surface,
    card: colors.surface,
    text: colors.onSurface,
    primary: colors.brand,
    border: 'transparent',
  },
};

const AppNavigator = () => (
  <NavigationContainer theme={navTheme}>
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false, // every screen renders its own TopAppBar
        animation: 'fade',
        contentStyle: { backgroundColor: colors.surface },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Search" component={SearchScreen} />
      <Stack.Screen name="SearchResults" component={SearchResultsScreen} />
      <Stack.Screen name="Watchlist" component={WatchlistScreen} />
      <Stack.Screen name="WatchlistEmpty" component={WatchlistEmptyScreen} />
      <Stack.Screen
        name="MovieDetail"
        component={MovieDetailScreen}
        options={{ animation: 'slide_from_bottom' }}
      />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
