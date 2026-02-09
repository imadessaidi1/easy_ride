import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { initI18n } from '@easy-ride/i18n';
import { useAppLanguage } from './src/i18n/useAppLanguage';
import AuthStartScreen from './src/screens/AuthStartScreen';
import AuthVerifyScreen from './src/screens/AuthVerifyScreen';
import CustomerHomeScreen from './src/screens/CustomerHomeScreen';
import CustomerRideStatusScreen from './src/screens/CustomerRideStatusScreen';
import DriverHomeScreen from './src/screens/DriverHomeScreen';
import DriverOffersScreen from './src/screens/DriverOffersScreen';
import DriverTripScreen from './src/screens/DriverTripScreen';
import SettingsScreen from './src/screens/SettingsScreen';

initI18n();

export type RootStackParamList = {
  AuthStart: undefined;
  AuthVerify: { destination: string };
  CustomerHome: undefined;
  CustomerRideStatus: undefined;
  DriverHome: undefined;
  DriverOffers: undefined;
  DriverTrip: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  useAppLanguage();

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="AuthStart">
        <Stack.Screen name="AuthStart" component={AuthStartScreen} />
        <Stack.Screen name="AuthVerify" component={AuthVerifyScreen} />
        <Stack.Screen name="CustomerHome" component={CustomerHomeScreen} />
        <Stack.Screen name="CustomerRideStatus" component={CustomerRideStatusScreen} />
        <Stack.Screen name="DriverHome" component={DriverHomeScreen} />
        <Stack.Screen name="DriverOffers" component={DriverOffersScreen} />
        <Stack.Screen name="DriverTrip" component={DriverTripScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
