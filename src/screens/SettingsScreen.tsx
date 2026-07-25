import React from 'react';
import {ScrollView, StyleSheet, Switch, Text, View} from 'react-native';
import {useAppStore} from '../store/appStore';
import {Card} from '../components/Card';

export default function SettingsScreen() {
  const theme = useAppStore(state => state.theme);
  const toggleTheme = useAppStore(state => state.toggleTheme);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>Settings</Text>
      <Text style={styles.title}>Privacy and experience</Text>

      <Card style={styles.settingCard}>
        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.sectionTitle}>Theme</Text>
            <Text style={styles.sectionText}>Switch between dark and light aesthetics.</Text>
          </View>
          <Switch value={theme === 'dark'} onValueChange={toggleTheme} trackColor={{false: '#475569', true: '#6C63FF'}} thumbColor="#F8FAFC" />
        </View>
      </Card>

      <Card style={styles.settingCard}>
        <Text style={styles.sectionTitle}>Privacy Dashboard</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>On-device analysis</Text>
        </View>
        <Text style={styles.sectionText}>Collected</Text>
        <Text style={styles.listText}>✓ Screen time</Text>
        <Text style={styles.listText}>✓ App usage duration</Text>
        <Text style={styles.listText}>✓ Usage categories</Text>
        <Text style={styles.listText}>✓ Goals</Text>
        <Text style={[styles.sectionText, styles.sectionSpacing]}>Not Collected</Text>
        <Text style={styles.listText}>✗ Chats</Text>
        <Text style={styles.listText}>✗ Messages</Text>
        <Text style={styles.listText}>✗ Photos</Text>
        <Text style={styles.listText}>✗ Contacts</Text>
        <Text style={styles.listText}>✗ Browsing history</Text>
      </Card>

      <Card style={styles.settingCard}>
        <Text style={styles.sectionTitle}>Permissions</Text>
        <Text style={styles.sectionText}>Screen time analytics and goal tracking are mocked for this review. TODO: replace with Android APIs later.</Text>
      </Card>

      <Card style={styles.settingCard}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.sectionText}>MindTrace AI helps students detect early burnout patterns with calm, privacy-first insights.</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: '#020617'},
  content: {padding: 20, paddingBottom: 40},
  eyebrow: {color: '#6C63FF', fontSize: 12, fontWeight: '700', letterSpacing: 1.2, textTransform: 'uppercase'},
  title: {color: '#F8FAFC', fontSize: 24, fontWeight: '800', marginTop: 6, marginBottom: 16},
  settingCard: {marginBottom: 14},
  rowBetween: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  sectionTitle: {color: '#F8FAFC', fontSize: 16, fontWeight: '700', marginBottom: 6},
  sectionText: {color: '#CBD5E1', fontSize: 13, lineHeight: 20},
  listText: {color: '#E2E8F0', fontSize: 13, marginTop: 4},
  badge: {alignSelf: 'flex-start', backgroundColor: 'rgba(34,197,94,0.16)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, marginVertical: 8},
  badgeText: {color: '#22C55E', fontSize: 12, fontWeight: '700'},
  sectionSpacing: {marginTop: 10},
});
