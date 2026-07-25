import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import SplashScreen from '../screens/SplashScreen';
import DashboardScreen from '../screens/DashboardScreen';
import DigitalHabitsScreen from '../screens/DigitalHabitsScreen';
import ProductivityScreen from '../screens/ProductivityScreen';
import WeeklyReportScreen from '../screens/WeeklyReportScreen';
import AICoachScreen from '../screens/AICoachScreen';
import SettingsScreen from '../screens/SettingsScreen';

export type RootStackParamList = {
  Splash: undefined;
  MainTabs: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Habits: undefined;
  Productivity: undefined;
  Reports: undefined;
  Coach: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: '#6C63FF',
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: {backgroundColor: '#0F172A', borderTopColor: 'rgba(148,163,184,0.12)'},
        tabBarLabelStyle: {fontSize: 11, fontWeight: '600'},
        tabBarIcon: ({color, size}) => {
          let iconName: string = 'home';
          switch (route.name) {
            case 'Dashboard':
              iconName = 'grid';
              break;
            case 'Habits':
              iconName = 'analytics';
              break;
            case 'Productivity':
              iconName = 'calendar';
              break;
            case 'Reports':
              iconName = 'bar-chart';
              break;
            case 'Coach':
              iconName = 'sparkles';
              break;
            case 'Settings':
              iconName = 'settings';
              break;
            default:
              iconName = 'home';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}>
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Habits" component={DigitalHabitsScreen} />
      <Tab.Screen name="Productivity" component={ProductivityScreen} />
      <Tab.Screen name="Reports" component={WeeklyReportScreen} />
      <Tab.Screen name="Coach" component={AICoachScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{headerShown: false}}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
