import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Svg, { Path } from 'react-native-svg';
import TopNav from '../components/TopNav';
import { MOCK_PREDICTED_APPS, MOCK_PREDICTION_SUMMARY, MOCK_TIMELINE_EVENTS} from '../Constants';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';


type HomeNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Home'
>;

interface Props { navigation: HomeNavigationProp; }

const Home: React.FC<Props> = ({ navigation }) => {
  const summary = MOCK_PREDICTION_SUMMARY;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning!";
    if (hour < 18) return "Good Afternoon!";
    return "Good Evening!";
  };

  return (
    <ScrollView style={styles.container}>
      <TopNav />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.subText}>{getGreeting()}</Text>
        <Text style={styles.title}>Your Day Ahead</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Icon name="search-outline" size={20} style={styles.searchIcon} />
        <TextInput
          placeholder="Search apps..."
          placeholderTextColor="#A1A1A3"
          style={styles.searchInput}
        />
      </View>

      {/* Prediction Accuracy */}
      <View style={styles.card}>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>Prediction Accuracy</Text>
          <Text style={styles.cardSubText}>{summary.correct} / {summary.total} correct today</Text>
          <View style={styles.trendRow}>
            <Icon name="trending-up-outline" size={16} color="#4ade80" />
            <Text style={styles.trendText}>+{summary.trend}% from yesterday</Text>
          </View>
        </View>

        <View style={styles.circleWrapper}>
          <Svg height="80" width="80" viewBox="0 0 36 36">
            <Path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#3A3A3C"
              strokeWidth="3.5"
            />
            <Path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#FF4C29"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={`${summary.accuracy}, 100`}
            />
          </Svg>
          <View style={styles.circleCenter}>
            <Text style={styles.circleText}>{summary.accuracy}%</Text>
          </View>
        </View>
      </View>

      {/* Today's Activity */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Activity</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Insights')}>
            <Text style={styles.linkText}>See full insights</Text>
          </TouchableOpacity>
        </View>

        <View >
          {MOCK_TIMELINE_EVENTS.map((event, index) => (
            <View key={event.app.id} style={styles.timelineItemWrapper}>
              {/* Vertical line */}
              {index !== MOCK_TIMELINE_EVENTS.length - 1 && (
                <View style={styles.timelineLine} />
              )}

              <View style={styles.timelineItem}>
                {/* Circle with icon */}
                <View style={styles.timelineIconWrapper}>
                  <event.app.icon size={20} color="#A1A1A3" />
                </View>

                {/* Text content */}
                <View style={styles.timelineContent}>
                  <Text style={styles.timelineAppName}>{event.app.name}</Text>
                  <Text style={styles.timelineTime}>{event.time}</Text>
                </View>

                {/* Status icon */}
                {event.correct ? (
                  <Icon name="checkmark-circle" size={24} color="#4ade80" />
                ) : (
                  <Icon name="close-circle" size={24} color="#f87171" />
                )}
              </View>
            </View>
          ))}
        </View>
      </View>


      {/* Top Predictions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Top Predictions</Text>
        {MOCK_PREDICTED_APPS.map(app => (
          <View key={app.id} style={styles.appCard}>
            <View style={styles.appLeft}>
              <View style={styles.appIconBox}>
                <app.icon size={24} color="#fff" />
              </View>
              <Text style={styles.appName}>{app.name}</Text>
            </View>
            <Text style={styles.appConfidence}>{app.confidence}%</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default Home;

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
  subText: {
    color: '#A1A1A3',
    fontSize: 16,
  },
  title: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
  },
  searchContainer: {
    position: 'relative',
    marginVertical: 16,
  },
  searchIcon: {
    position: 'absolute',
    left: 12,
    top: 12,
    color: '#A1A1A3',
    zIndex:10
  },
  searchInput: {
    backgroundColor: '#2C2C2E',
    borderColor: '#3A3A3C',
    borderWidth: 1,
    borderRadius: 20,
    color: '#fff',
    paddingVertical: 10,
    paddingLeft: 40,
    paddingRight: 12,
  },
  card: {
    backgroundColor: '#2C2C2E',
    borderRadius: 28,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 16,
    color: '#A1A1A3',
    fontWeight: '600',
  },
  cardSubText: {
    fontSize: 13,
    color: '#A1A1A3',
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  trendText: {
    color: '#4ade80',
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 4,
  },
  circleWrapper: {
    position: 'relative',
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleCenter: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '700',
    marginBottom: 12,
  },
  linkText: {
    color: '#FF4C29',
    fontSize: 14,
    fontWeight: '600',
  },

  timelineItemWrapper: {
    marginBottom: 24,
    position: 'relative',
  },

  timelineLine: {
    position: 'absolute',
    left: 20, // center of circle
    top: 28, // start below circle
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

  timelineContent: {
    flex: 1,
  },

  timelineAppName: {
    color: '#fff',
    fontWeight: '600',
  },

  timelineTime: {
    color: '#A1A1A3',
    fontSize: 12,
  },
  timelineLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(28,28,30,0.6)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  learningTitle: {
    color: '#fff',
    fontWeight: '600',
  },
  learningSubText: {
    color: '#A1A1A3',
    fontSize: 13,
  },
  greenText: {
    color: '#4ade80',
    fontWeight: '700',
  },
  appCard: {
    backgroundColor: '#2C2C2E',
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
  },
  appLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appIconBox: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(28,28,30,0.6)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  appName: {
    color: '#fff',
    fontWeight: '600',
  },
  appConfidence: {
    color: '#FF4C29',
    fontWeight: '700',
    fontSize: 16,
  },
});