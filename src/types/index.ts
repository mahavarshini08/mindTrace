export type ThemeMode = 'light' | 'dark';
export type RiskLevel = 'Low' | 'Moderate' | 'High';

export interface DailyMetric {
  date: string;
  screenTime: number;
  productiveTime: number;
  entertainmentTime: number;
  socialTime: number;
  focusScore: number;
  nightUsage: number;
  goalCompletion: number;
}

export interface GoalItem {
  id: string;
  title: string;
  target: number;
  unit: string;
  actual: number;
  color: string;
}

export interface UsageCategory {
  name: string;
  value: number;
  color: string;
}

export interface AnalyticsPoint {
  label: string;
  screenTime: number;
  productivity: number;
  focus: number;
  burnout: number;
}

export interface BurnoutResult {
  score: number;
  level: RiskLevel;
  reason: string;
}

export interface DashboardSnapshot {
  todayScreenTime: number;
  productiveTime: number;
  entertainmentTime: number;
  socialTime: number;
  focusScore: number;
  burnoutRisk: BurnoutResult;
  goalCompletion: number;
  insight: string;
  usageBreakdown: UsageCategory[];
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}
