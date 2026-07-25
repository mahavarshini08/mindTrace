import React, {useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Animated, {Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming} from 'react-native-reanimated';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../navigation/AppNavigator';

export default function SplashScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(withTiming(1, {duration: 1800, easing: Easing.inOut(Easing.ease)}), -1, true);
    const timer = setTimeout(() => navigation.replace('MainTabs'), 1800);
    return () => clearTimeout(timer);
  }, [navigation, rotation]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{rotate: `${rotation.value * 360}deg`}, {scale: 0.92 + rotation.value * 0.08}],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logo, animatedStyle]}>
        <Text style={styles.logoText}>M</Text>
      </Animated.View>
      <Text style={styles.title}>MindTrace AI</Text>
      <Text style={styles.tagline}>Understand your habits. Prevent burnout.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#020617',
    paddingHorizontal: 24,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 32,
    backgroundColor: '#6C63FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#6C63FF',
    shadowOpacity: 0.35,
    shadowRadius: 24,
    shadowOffset: {width: 0, height: 10},
  },
  logoText: {
    color: '#F8FAFC',
    fontSize: 44,
    fontWeight: '800',
  },
  title: {
    color: '#F8FAFC',
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
  },
  tagline: {
    color: '#94A3B8',
    fontSize: 16,
    textAlign: 'center',
  },
});
