import React from 'react';
import { ActivityIndicator, View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LangProvider, useLang } from './src/i18n';
import { SessionProvider, useSession } from './src/session';
import AuthScreen from './src/screens/AuthScreen';
import SearchScreen from './src/screens/SearchScreen';
import PublishScreen from './src/screens/PublishScreen';
import MyTripsScreen from './src/screens/MyTripsScreen';
import RideScreen from './src/screens/RideScreen';
import { C } from './src/theme';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

const icon = (ch) => ({ color }) => <Text style={{ color, fontSize: 20 }}>{ch}</Text>;

function MainTabs() {
  const { t } = useLang();
  return (
    <Tabs.Navigator screenOptions={{
      tabBarActiveTintColor: C.ok, tabBarInactiveTintColor: C.mute,
      headerStyle: { backgroundColor: C.deep }, headerTintColor: '#fff',
    }}>
      <Tabs.Screen name="Search" component={SearchScreen} options={{ title: t('search'), headerShown: false, tabBarIcon: icon('⌕') }} />
      <Tabs.Screen name="Publish" component={PublishScreen} options={{ title: t('publish'), tabBarIcon: icon('＋') }} />
      <Tabs.Screen name="Mine" component={MyTripsScreen} options={{ title: t('mine'), tabBarIcon: icon('◉') }} />
    </Tabs.Navigator>
  );
}

function Root() {
  const { user, ready } = useSession();
  if (!ready) {
    return <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: C.deep }}><ActivityIndicator color={C.accent} /></View>;
  }
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: C.deep }, headerTintColor: '#fff' }}>
      {user ? (
        <>
          <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
          <Stack.Screen name="Ride" component={RideScreen} options={{ title: 'Momaride' }} />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthScreen} options={{ headerShown: false }} />
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <LangProvider>
        <SessionProvider>
          <NavigationContainer>
            <StatusBar style="light" />
            <Root />
          </NavigationContainer>
        </SessionProvider>
      </LangProvider>
    </SafeAreaProvider>
  );
}
