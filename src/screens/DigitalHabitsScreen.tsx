import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {PieChart, BarChart} from 'react-native-chart-kit';
import {ScreenTimeService} from '../services/mockServices';
import {Card} from '../components/Card';
import {UsageCategory} from '../types';

export default function DigitalHabitsScreen() {
  const [breakdown, setBreakdown] = useState<UsageCategory[]>([]);

  useEffect(() => {
    ScreenTimeService.getUsageBreakdown().then(setBreakdown);
  }, []);

  const chartData = breakdown.map(item => ({
    name: item.name,
    population: item.value,
    color: item.color,
    legendFontColor: '#F8FAFC',
    legendFontSize: 12,
  }));

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>Digital Habits</Text>
      <Text style={styles.title}>Balanced usage insights</Text>

      <Card style={styles.chartCard}>
        <Text style={styles.sectionTitle}>Usage mix</Text>
        <PieChart
          data={chartData}
          width={320}
          height={220}
          chartConfig={{backgroundGradientFrom: '#0F172A', backgroundGradientTo: '#0F172A', color: () => '#F8FAFC', labelColor: () => '#F8FAFC'}}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="20"
          center={[10, 10]}
          absolute
        />
      </Card>

      <Card style={styles.chartCard}>
        <Text style={styles.sectionTitle}>Momentum</Text>
        <BarChart
          data={{labels: ['Today', 'Week', 'Month'], datasets: [{data: [5.4, 4.8, 4.1]}]}}
          width={300}
          height={180}
          chartConfig={{backgroundGradientFrom: '#0F172A', backgroundGradientTo: '#0F172A', color: () => '#6C63FF', labelColor: () => '#F8FAFC'}}
          verticalLabelRotation={0}
          fromZero
          yAxisLabel=""
          yAxisSuffix=""
        />
      </Card>

      <View style={styles.cardList}>
        {['Today', 'This Week', 'Last Month'].map((period, index) => (
          <Card key={period} style={styles.periodCard}>
            <Text style={styles.periodLabel}>{period}</Text>
            <Text style={styles.periodValue}>{index === 0 ? '4.8h' : index === 1 ? '31.2h' : '118h'}</Text>
            <Text style={styles.periodHint}>Balanced focus and recovery rhythm</Text>
          </Card>
        ))}
      </View>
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
  cardList: {gap: 12},
  periodCard: {marginBottom: 12},
  periodLabel: {color: '#94A3B8', fontSize: 13, marginBottom: 8},
  periodValue: {color: '#F8FAFC', fontSize: 22, fontWeight: '800'},
  periodHint: {color: '#CBD5E1', fontSize: 13, marginTop: 6},
});
