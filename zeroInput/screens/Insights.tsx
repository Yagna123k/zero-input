import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { CheckCircle2, XCircle, TrendingUp } from 'lucide-react-native';
import { MOCK_USAGE_DATA, MOCK_ACCURACY_DATA, MOCK_PREDICTION_SUMMARY, MOCK_TIMELINE_EVENTS, MOCK_CONTEXTUAL_ACCURACY } from '../Constants';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';
import TopNav from '../components/TopNav';
import { wp } from '../helpers/common';


type InsightsNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Insights'
>;

interface Props { navigation: InsightsNavigationProp; }

const Insights: React.FC<Props> = ({ navigation }) => {
  const summary = MOCK_PREDICTION_SUMMARY;

  return (
    <ScrollView style={styles.container}>
      <TopNav />

      <View style={styles.header}>
        <Text style={styles.title}>Your Insights</Text>
      </View>
      {/* Prediction Accuracy */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Prediction Accuracy</Text>
        <Text style={styles.largeText}>
          {summary.accuracy}% <Text style={styles.subText}>today</Text>
        </Text>
        <View style={styles.trendRow}>
          <TrendingUp size={16} color="#4ade80" strokeWidth={2.5} />
          <Text style={styles.trendText}>+{summary.trend}% vs yesterday</Text>
        </View>
      </View>

      {/* Improvement Over Time */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Improvement Over Time</Text>
        <Text style={styles.subInfo}>"Learning fast — 12% better than first week."</Text>
        <LineChart
          data={{
            labels: MOCK_ACCURACY_DATA.map(d => d.month),
            datasets: [{ data: MOCK_ACCURACY_DATA.map(d => d.accuracy) }],
          }}
          width={wp(82)}
          height={250}
          chartConfig={{
            backgroundGradientFrom: '#1C1C1E',
            backgroundGradientTo: '#1C1C1E',
            color: (opacity = 1) => `rgba(255,76,41,${opacity})`,
            labelColor: () => '#B0B0B0',
            propsForDots: {
              r: '5',
              strokeWidth: '0',
              fill: '#FF4C29',
            },
          }}
          style={{ borderRadius: 24 }}
        />
      </View>

      {/* Daily Prediction Log */}
      <View style={{ marginBottom: 24 }}>
        <Text style={styles.sectionTitle}>Daily Prediction Log</Text>
        <View style={{ marginLeft: 20 }}>
          {MOCK_TIMELINE_EVENTS.map((event, index) => (
            <View key={event.app.id + event.time} style={{ marginBottom: 24, position: 'relative' }}>
              {index !== MOCK_TIMELINE_EVENTS.length - 1 && (
                <View style={styles.timelineLine} />
              )}
              <View style={styles.timelineItem}>
                <View style={styles.timelineIconWrapper}>
                  {event.correct ? (
                    <CheckCircle2 size={20} color="#4ade80" />
                  ) : (
                    <XCircle size={20} color="#f87171" />
                  )}
                </View>
                <View style={{ flex: 1, paddingTop: 6 }}>
                  <Text style={styles.timelineAppName}>{event.time} — {event.app.name}</Text>
                  {!event.correct && event.insight && (
                    <Text style={styles.timelineTime}>{event.insight}</Text>
                  )}
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Usage Time by Day */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Usage Time by Day</Text>
        <BarChart
          data={{
            labels: MOCK_USAGE_DATA.map(d => d.day),
            datasets: [{ data: MOCK_USAGE_DATA.map(d => d.time) }],
          }}
          width={wp(82)}
          height={250}          
          fromZero
          yAxisLabel=""
          yAxisSuffix=""
          chartConfig={{
            backgroundGradientFrom: '#1C1C1E',
            backgroundGradientTo: '#1C1C1E',
            color: (opacity = 1) => `rgba(255,76,41,${opacity})`,
            labelColor: () => '#B0B0B0',
          }}
          style={{ borderRadius: 24 }}
          showValuesOnTopOfBars
          withInnerLines={false}
        />
      </View>

      {/* Contextual Intelligence */}
      <View style={{ marginBottom: 40 }}>
        <Text style={styles.sectionTitle}>Contextual Intelligence</Text>
        <View style={styles.card}>
          {MOCK_CONTEXTUAL_ACCURACY.map(ctx => (
            <View key={ctx.context} style={styles.contextRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={styles.contextIcon}>
                  <ctx.icon size={20} color="#A1A1A3" />
                </View>
                <Text style={styles.timelineAppName}>{ctx.context} → {ctx.app}</Text>
              </View>
              <Text style={styles.trendText}>{ctx.accuracy}%</Text>
            </View>
          ))}
        </View>
      </View>

    </ScrollView>
  );
};

export default Insights;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1C1E',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#2C2C2E',
    borderRadius: 24,
    padding: 16,
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#A1A1A3',
    marginBottom: 8,
  },
  largeText: {
    fontSize: 48,
    fontWeight: '700',
    color: '#fff',
  },
  subText: {
    fontSize: 20,
    fontWeight: '500',
    color: '#A1A1A3',
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  trendText: {
    fontWeight: '700',
    fontSize: 14,
    color: '#4ade80',
    marginLeft: 4,
  },
  subInfo: {
    fontSize: 12,
    color: '#A1A1A3',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
  },
  timelineLine: {
    position: 'absolute',
    left: 20,
    top: 28,
    width: 2,
    height: '100%',
    backgroundColor: '#3A3A3C',
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  timelineIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1C1C1E',
    borderWidth: 2,
    borderColor: '#3A3A3C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    zIndex: 10,
  },
  timelineAppName: {
    fontWeight: '600',
    color: '#fff',
  },
  timelineTime: {
    fontSize: 12,
    color: '#A1A1A3',
    marginTop: 2,
  },
  contextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  contextIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(44,44,46,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});