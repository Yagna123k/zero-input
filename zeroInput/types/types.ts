import React from 'react';

export enum AppScreen {
  Home = '/',
  Insights = '/insights',
  Settings = '/settings',
  Feedback = '/feedback',
}

export interface PredictedApp {
  id: string;
  name: string;
  icon: React.ElementType;
  confidence?: number;
}

export interface UsageData {
  day: string;
  time: number;
}

export interface AccuracyData {
  month: string;
  accuracy: number;
}

export interface TimelineEvent {
  time: string;
  app: PredictedApp;
  correct: boolean;
  insight?: string;
}

export interface PredictionSummary {
    accuracy: number;
    correct: number;
    total: number;
    trend: number;
}

export interface WeeklyImprovementData {
  improvement: number;
}

export interface ContextualAccuracy {
    context: string;
    icon: React.ElementType;
    app: string;
    accuracy: number;
}