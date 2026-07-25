import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {ScreenTimeService} from '../services/mockServices';
import {Card} from '../components/Card';
import {StatRing} from '../components/StatRing';
import {DashboardSnapshot} from '../types';

export default function DashboardScreen() {
  const [snapshot, setSnapshot] = useState<DashboardSnapshot | null>(null);

  useEffect(() => {
    ScreenTimeService.getTodaySnapshot().then(setSnapshot);
  }, []);

  if (!snapshot) {
    return <View style={styles.loading} />;
  }

  const riskColor = snapshot.burnoutRisk.level === 'High' ? '#F43F5E' : snapshot.burnoutRisk.level === 'Moderate' ? '#FB923C' : '#22C55E';

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>MindTrace AI</Text>
        <Text style={styles.title}>Your digital wellness snapshot</Text>
      </View>

      <Card style={styles.heroCard}>
        <Text style={styles.heroLabel}>Today&apos;s Screen Time</Text>
        <Text style={styles.heroValue}>{snapshot.todayScreenTime.toFixed(1)}h</Text>
        <Text style={styles.heroHint}>{snapshot.insight}</Text>
      </Card>

      <View style={styles.grid}>
        <Card style={styles.metricCard}>
          <StatRing value={Math.min(100, snapshot.productiveTime * 12)} label="Productive" color="#6C63FF" />
        </Card>
        <Card style={styles.metricCard}>
          <StatRing value={Math.min(100, snapshot.entertainmentTime * 18)} label="Entertainment" color="#22C55E" />
        </Card>
        <Card style={styles.metricCard}>
          <StatRing value={snapshot.focusScore} label="Focus" color="#38BDF8" />
        </Card>
        <Card style={styles.metricCard}>
          <StatRing value={snapshot.goalCompletion} label="Goal" color={riskColor} />
        </Card>
      </View>

      <Card style={styles.summaryCard}>
        <View style={styles.rowBetween}>
          <Text style={styles.sectionTitle}>Burnout Risk</Text>
          <Text style={[styles.riskText, {color: riskColor}]}>{snapshot.burnoutRisk.level}</Text>
        </View>
        <Text style={styles.summaryText}>{snapshot.burnoutRisk.reason}</Text>
      </Card>

      <Card style={styles.summaryCard}>
        <Text style={styles.sectionTitle}>AI Insight</Text>
        <Text style={styles.summaryText}>{snapshot.insight}</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: '#020617'},
  content: {padding: 20, paddingBottom: 40},
  loading: {flex: 1, backgroundColor: '#020617'},
  header: {marginBottom: 16},
  eyebrow: {color: '#6C63FF', fontSize: 12, fontWeight: '700', letterSpacing: 1.2, textTransform: 'uppercase'},
  title: {color: '#F8FAFC', fontSize: 24, fontWeight: '800', marginTop: 6},
  heroCard: {marginBottom: 16},
  heroLabel: {color: '#94A3B8', fontSize: 13, marginBottom: 8},
  heroValue: {color: '#F8FAFC', fontSize: 34, fontWeight: '800'},
  heroHint: {color: '#CBD5E1', fontSize: 13, marginTop: 8, lineHeight: 20},
  grid: {flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 16},
  metricCard: {width: '48%', alignItems: 'center', marginBottom: 12, paddingVertical: 16},
  summaryCard: {marginBottom: 12},
  rowBetween: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8},
  sectionTitle: {color: '#F8FAFC', fontSize: 16, fontWeight: '700'},
  riskText: {fontSize: 15, fontWeight: '700'},
  summaryText: {color: '#CBD5E1', fontSize: 13, lineHeight: 20},
});
