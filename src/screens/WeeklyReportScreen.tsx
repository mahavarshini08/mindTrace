import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {LineChart} from 'react-native-chart-kit';
import {AnalyticsService} from '../services/mockServices';
import {Card} from '../components/Card';
import {AnalyticsPoint} from '../types';

export default function WeeklyReportScreen() {
  const [analytics, setAnalytics] = useState<AnalyticsPoint[]>([]);
  const [summary, setSummary] = useState({summary: '', trend: ''});

  useEffect(() => {
    Promise.all([AnalyticsService.getAnalytics(), AnalyticsService.getSummary()]).then(([data, report]) => {
      setAnalytics(data);
      setSummary(report);
    });
  }, []);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>Weekly Report</Text>
      <Text style={styles.title}>Behavioral trend review</Text>

      <Card style={styles.chartCard}>
        <Text style={styles.sectionTitle}>Screen Time</Text>
        <LineChart
          data={{labels: analytics.slice(-7).map(item => item.label), datasets: [{data: analytics.slice(-7).map(item => item.screenTime)}]}}
          width={320}
          height={180}
          chartConfig={{backgroundGradientFrom: '#0F172A', backgroundGradientTo: '#0F172A', color: () => '#38BDF8', labelColor: () => '#F8FAFC'}}
          bezier
          fromZero
        />
      </Card>

      <Card style={styles.chartCard}>
        <Text style={styles.sectionTitle}>Productivity</Text>
        <LineChart
          data={{labels: analytics.slice(-7).map(item => item.label), datasets: [{data: analytics.slice(-7).map(item => item.productivity)}]}}
          width={320}
          height={180}
          chartConfig={{backgroundGradientFrom: '#0F172A', backgroundGradientTo: '#0F172A', color: () => '#6C63FF', labelColor: () => '#F8FAFC'}}
          bezier
          fromZero
        />
      </Card>

      <Card style={styles.aiCard}>
        <Text style={styles.sectionTitle}>AI Summary</Text>
        <Text style={styles.summaryText}>{summary.summary}</Text>
        <Text style={styles.trendText}>{summary.trend}</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: '#020617'},
  content: {padding: 20, paddingBottom: 40},
  eyebrow: {color: '#6C63FF', fontSize: 12, fontWeight: '700', letterSpacing: 1.2, textTransform: 'uppercase'},
  title: {color: '#F8FAFC', fontSize: 24, fontWeight: '800', marginTop: 6, marginBottom: 16},
  chartCard: {marginBottom: 16, alignItems: 'center'},
  sectionTitle: {color: '#F8FAFC', fontSize: 16, fontWeight: '700', marginBottom: 12, alignSelf: 'flex-start'},
  aiCard: {marginBottom: 12},
  summaryText: {color: '#CBD5E1', fontSize: 13, lineHeight: 20},
  trendText: {color: '#22C55E', fontSize: 13, fontWeight: '700', marginTop: 10},
});
