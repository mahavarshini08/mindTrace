import { storageService } from '../utils/storage';
import {
  AIMessage,
  AnalyticsPoint,
  BurnoutResult,
  DashboardSnapshot,
  DailyMetric,
  GoalItem,
  UsageCategory,
} from '../types';

const createHistory = (): DailyMetric[] => {
  const history: DailyMetric[] = [];
  const today = new Date();

  for (let index = 29; index >= 0; index -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - index);
    const dayFactor = 1 + (index % 5) * 0.04;
    history.push({
      date: date.toISOString().split('T')[0],
      screenTime: Math.round((4.8 + dayFactor * 0.7) * 10) / 10,
      productiveTime: Math.round((3.2 + dayFactor * 0.5) * 10) / 10,
      entertainmentTime: Math.round((1.6 - dayFactor * 0.1) * 10) / 10,
      socialTime: Math.round((0.9 + dayFactor * 0.08) * 10) / 10,
      focusScore: Math.max(60, Math.min(95, Math.round(78 + (index % 6) * 2))),
      nightUsage: Math.max(10, Math.min(85, Math.round(37 + (index % 7) * 5))),
      goalCompletion: Math.max(40, Math.min(92, Math.round(72 + (index % 4) * 4))),
    });
  }

  return history;
};

const history = createHistory();

export const ScreenTimeService = {
  async getTodaySnapshot(): Promise<DashboardSnapshot> {
    const latest = history[history.length - 1];
    const previous = history[history.length - 2] ?? latest;
    const productiveDelta = latest.productiveTime - previous.productiveTime;
    const entertainmentDelta = latest.entertainmentTime - previous.entertainmentTime;
    const insight = productiveDelta > 0
      ? 'Productive time improved slightly after a calmer evening routine.'
      : entertainmentDelta > 0
        ? 'Entertainment usage increased compared to your weekly average while productive usage slipped.'
        : 'Your habits stayed balanced today. Keep the focus streak alive.';

    const breakdown: UsageCategory[] = [
      {name: 'Education', value: 5.2, color: '#6C63FF'},
      {name: 'Entertainment', value: 2.1, color: '#22C55E'},
      {name: 'Social', value: 1.4, color: '#38BDF8'},
      {name: 'Communication', value: 1.0, color: '#FB923C'},
      {name: 'Gaming', value: 0.8, color: '#F43F5E'},
      {name: 'News', value: 0.7, color: '#A78BFA'},
    ];

    const burnoutRisk = await BurnoutService.calculate({
      productiveTime: latest.productiveTime,
      entertainmentTime: latest.entertainmentTime,
      focusScore: latest.focusScore,
      nightUsage: latest.nightUsage,
      goalCompletion: latest.goalCompletion,
    });

    return {
      todayScreenTime: latest.screenTime,
      productiveTime: latest.productiveTime,
      entertainmentTime: latest.entertainmentTime,
      socialTime: latest.socialTime,
      focusScore: latest.focusScore,
      burnoutRisk,
      goalCompletion: latest.goalCompletion,
      insight,
      usageBreakdown: breakdown,
    };
  },

  async getUsageBreakdown(): Promise<UsageCategory[]> {
    return [
      {name: 'Education', value: 5.2, color: '#6C63FF'},
      {name: 'Entertainment', value: 2.1, color: '#22C55E'},
      {name: 'Social', value: 1.4, color: '#38BDF8'},
      {name: 'Communication', value: 1.0, color: '#FB923C'},
      {name: 'Gaming', value: 0.8, color: '#F43F5E'},
      {name: 'News', value: 0.7, color: '#A78BFA'},
    ];
  },

  async getHistory(): Promise<DailyMetric[]> {
    return history;
  },
};

export const GoalService = {
  async getGoals(): Promise<GoalItem[]> {
    const stored = storageService.getString('goals');
    if (!stored) {
      return [
        {id: 'study', title: 'Study', target: 240, unit: 'min', actual: 180, color: '#6C63FF'},
        {id: 'entertainment', title: 'Entertainment', target: 60, unit: 'min', actual: 42, color: '#22C55E'},
        {id: 'instagram', title: 'Instagram', target: 30, unit: 'min', actual: 24, color: '#FB923C'},
      ];
    }
    return JSON.parse(stored) as GoalItem[];
  },

  async saveGoals(goals: GoalItem[]): Promise<GoalItem[]> {
    storageService.setString('goals', JSON.stringify(goals));
    return goals;
  },
};

export const AnalyticsService = {
  async getAnalytics(): Promise<AnalyticsPoint[]> {
    return history.map(item => ({
      label: item.date.slice(5),
      screenTime: item.screenTime,
      productivity: item.productiveTime,
      focus: item.focusScore,
      burnout: Math.max(20, Math.min(90, item.nightUsage + item.entertainmentTime * 15)),
    }));
  },

  async getSummary(): Promise<{summary: string; trend: string}> {
    const data = history.slice(-7);
    const avgProductive = data.reduce((sum, item) => sum + item.productiveTime, 0) / data.length;
    const lastProductive = data[data.length - 1].productiveTime;
    const delta = ((lastProductive - avgProductive) / avgProductive) * 100;
    const entertainment = data.reduce((sum, item) => sum + item.entertainmentTime, 0) / data.length;
    const lastEntertainment = data[data.length - 1].entertainmentTime;
    const entertainmentDelta = ((lastEntertainment - entertainment) / entertainment) * 100;

    return {
      summary: `This week your productive time increased by ${delta.toFixed(0)}% while entertainment usage reduced by ${Math.abs(entertainmentDelta).toFixed(0)}%.`,
      trend: lastProductive > avgProductive ? 'Momentum is building.' : 'A little recovery work is still needed.',
    };
  },
};

export const BurnoutService = {
  async calculate(metrics: {
    productiveTime: number;
    entertainmentTime: number;
    focusScore: number;
    nightUsage: number;
    goalCompletion: number;
  }): Promise<BurnoutResult> {
    const productivePenalty = Math.max(0, 100 - metrics.productiveTime * 20);
    const entertainmentPenalty = Math.min(100, metrics.entertainmentTime * 22);
    const focusPenalty = 100 - metrics.focusScore;
    const nightPenalty = metrics.nightUsage;
    const goalPenalty = 100 - metrics.goalCompletion;

    const score = Math.round(
      (productivePenalty + entertainmentPenalty + focusPenalty + nightPenalty + goalPenalty) / 5,
    );

    let level: BurnoutResult['level'] = 'Low';
    let reason = 'Your habits look steady and your recovery rhythm is good.';

    if (score >= 75) {
      level = 'High';
      reason = 'Higher entertainment usage and lower focus compared to your weekly trend.';
    } else if (score >= 50) {
      level = 'Moderate';
      reason = 'You are building momentum, but late-night usage is still pulling your focus down.';
    }

    return {score, level, reason};
  },
};

export const AIService = {
  async getSuggestedPrompts(): Promise<string[]> {
    return [
      'How can I improve focus?',
      'Why is my burnout score increasing?',
      'Give me productivity tips.',
    ];
  },

  async getReply(message: string): Promise<string> {
    const prompt = message.toLowerCase();

    if (prompt.includes('burnout')) {
      return 'Your score is rising because late-night usage and entertainment time are consistently higher than your weekday baseline. Try a screen-free wind-down before bed and cap your evening scrolls.';
    }

    if (prompt.includes('focus')) {
      return 'Start with a 25-minute focus sprint, silence notifications, and place your biggest task first. Small structured blocks usually outperform long distracted sessions.';
    }

    return 'A strong reset for the next day is a 10-minute planning block, one deep work sprint, and a short walk before you open social apps.';
  },

  async getInitialMessages(): Promise<AIMessage[]> {
    return [
      {id: 'welcome', role: 'assistant', text: 'I can help you coach your routine, reduce burnout risk, and build better work rhythms.'},
      {id: 'prompt-1', role: 'assistant', text: 'Try asking: How can I improve focus? or Why is my burnout score increasing?'},
    ];
  },
};
