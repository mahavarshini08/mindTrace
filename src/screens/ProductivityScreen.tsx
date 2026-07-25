import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {GoalService} from '../services/mockServices';
import {Card} from '../components/Card';
import {GoalItem} from '../types';

export default function ProductivityScreen() {
  const [goals, setGoals] = useState<GoalItem[]>([]);

  useEffect(() => {
    GoalService.getGoals().then(setGoals);
  }, []);

  const saveGoals = async (updatedGoals: GoalItem[]) => {
    const saved = await GoalService.saveGoals(updatedGoals);
    setGoals(saved);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>Productivity</Text>
      <Text style={styles.title}>Daily goals and momentum</Text>
      {goals.map(goal => {
        const percent = Math.min(100, Math.round((goal.actual / goal.target) * 100));
        return (
          <Card key={goal.id} style={styles.goalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.goalTitle}>{goal.title}</Text>
              <Text style={styles.goalAmount}>{percent}%</Text>
            </View>
            <Text style={styles.goalMeta}>{goal.actual}{goal.unit} / {goal.target}{goal.unit}</Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, {width: `${percent}%`, backgroundColor: goal.color}]} />
            </View>
            <Text style={styles.hint}>Planned vs actual progress is stored locally and ready for real-device integration.</Text>
          </Card>
        );
      })}
      <Card style={styles.infoCard}>
        <Text style={styles.infoTitle}>What this is</Text>
        <Text style={styles.infoText}>These goals reflect a mock layer for the first review. Later they can be replaced by Android-native tracking and reminders.</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: '#020617'},
  content: {padding: 20, paddingBottom: 40},
  eyebrow: {color: '#6C63FF', fontSize: 12, fontWeight: '700', letterSpacing: 1.2, textTransform: 'uppercase'},
  title: {color: '#F8FAFC', fontSize: 24, fontWeight: '800', marginTop: 6, marginBottom: 16},
  goalCard: {marginBottom: 14},
  rowBetween: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  goalTitle: {color: '#F8FAFC', fontSize: 16, fontWeight: '700'},
  goalAmount: {color: '#6C63FF', fontSize: 15, fontWeight: '700'},
  goalMeta: {color: '#94A3B8', fontSize: 13, marginTop: 4},
  progressTrack: {height: 10, borderRadius: 999, backgroundColor: 'rgba(148,163,184,0.2)', marginTop: 12},
  progressFill: {height: 10, borderRadius: 999},
  hint: {color: '#CBD5E1', marginTop: 10, fontSize: 12, lineHeight: 18},
  infoCard: {marginTop: 8},
  infoTitle: {color: '#F8FAFC', fontSize: 16, fontWeight: '700', marginBottom: 6},
  infoText: {color: '#CBD5E1', fontSize: 13, lineHeight: 20},
});
