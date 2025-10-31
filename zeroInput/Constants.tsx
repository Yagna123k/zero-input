import { Smartphone, Mail, Camera, Settings, MessageSquare, Music, BarChart2, Cloud, Briefcase, Film, MapPin, Coffee, Zap, Home } from 'lucide-react-native';
import { PredictedApp, UsageData, AccuracyData, PredictionSummary, TimelineEvent, WeeklyImprovementData, ContextualAccuracy } from './types/types';

export const MOCK_PREDICTED_APPS: PredictedApp[] = [
  { id: '1', name: 'Mail', icon: Mail, confidence: 92 },
  { id: '2', name: 'Work Chat', icon: Briefcase, confidence: 85 },
  { id: '3', name: 'Music Player', icon: Music, confidence: 78 },
  { id: '4', name: 'Camera', icon: Camera, confidence: 62 },
];

export const MOCK_RECENT_APPS: PredictedApp[] = [
  { id: '5', name: 'Photos', icon: Smartphone },
  { id: '6', name: 'Messages', icon: MessageSquare },
  { id: '7', name: 'Analytics', icon: BarChart2 },
  { id: '8', name: 'Weather', icon: Cloud },
  { id: '9', name: 'Settings', icon: Settings },
];

export const MOCK_SUGGESTIONS: PredictedApp[] = [
  { id: '10', name: 'Morning Briefing', icon: Coffee },
  { id: '11', name: 'Evening Wind Down', icon: Film },
  { id: '12', name: 'Weekend Trip', icon: MapPin },
  { id: '13', name: 'Focus Mode', icon: Zap },
];

export const MOCK_PREDICTION_SUMMARY: PredictionSummary = {
    accuracy: 92,
    correct: 18,
    total: 20,
    trend: 4,
};

export const MOCK_TIMELINE_EVENTS: TimelineEvent[] = [
  { time: '8:55 AM', app: { id: 'work-chat', name: 'Zoom', icon: Briefcase }, correct: true },
  { time: '12:05 PM', app: { id: 'messages', name: 'WhatsApp', icon: MessageSquare }, correct: true },
  { time: '3:20 PM', app: { id: 'youtube', name: 'YouTube', icon: Film }, correct: false, insight: 'Opened Instagram instead' },
  { time: '6:30 PM', app: { id: 'music', name: 'Spotify', icon: Music }, correct: true },
];

export const MOCK_CONTEXTUAL_ACCURACY: ContextualAccuracy[] = [
    { context: 'Home', icon: Home, app: 'WhatsApp', accuracy: 96 },
    { context: 'Campus', icon: Briefcase, app: 'Zoom', accuracy: 89 },
    { context: 'Café', icon: Coffee, app: 'Instagram', accuracy: 82 },
];

export const MOCK_WEEKLY_IMPROVEMENT: WeeklyImprovementData[] = [
  { improvement: 82 },
  { improvement: 84 },
  { improvement: 83 },
  { improvement: 86 },
  { improvement: 88 },
  { improvement: 90 },
  { improvement: 92 },
];

export const MOCK_USAGE_DATA: UsageData[] = [
  { day: 'Mon', time: 4.5 },
  { day: 'Tue', time: 3.8 },
  { day: 'Wed', time: 5.2 },
  { day: 'Thu', time: 4.1 },
  { day: 'Fri', time: 6.0 },
  { day: 'Sat', time: 7.2 },
  { day: 'Sun', time: 5.5 },
];

export const MOCK_ACCURACY_DATA: AccuracyData[] = [
    { month: 'Jan', accuracy: 75 },
    { month: 'Feb', accuracy: 78 },
    { month: 'Mar', accuracy: 82 },
    { month: 'Apr', accuracy: 81 },
    { month: 'May', accuracy: 85 },
    { month: 'Jun', accuracy: 88 },
];