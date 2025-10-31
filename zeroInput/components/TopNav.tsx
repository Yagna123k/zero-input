import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { StyleSheet } from 'react-native';

const TopNav: React.FC = () => {
  return (
    <View style={styles.nav}>
      <Text style={styles.logoText}>ZeroInput</Text>

      <View style={styles.rightSection}>
        {/* Bell Notification Button */}
        <TouchableOpacity style={styles.bellButton}>
          <Icon name="notifications-outline" size={24} color="#A1A1A3" />
          <View style={styles.notificationDot} />
        </TouchableOpacity>

        {/* Profile/User Button */}
        <TouchableOpacity style={styles.userButton}>
          <Icon name="person-outline" size={20} color="#A1A1A3" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TopNav;


const styles = StyleSheet.create({
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  bellButton: {
    position: 'relative',
    padding: 4,
  },
  notificationDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FF4C29',
    borderWidth: 2,
    borderColor: '#1C1C1E',
  },
  userButton: {
    width: 40,
    height: 40,
    backgroundColor: '#2C2C2E',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});