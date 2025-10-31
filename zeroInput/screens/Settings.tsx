import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';
import { 
  Shield, 
  BarChart3, 
  Download, 
  BrainCircuit, 
  RotateCw, 
  Pause,  
  Bell, 
  Timer, 
  Vibrate, 
  Moon, 
  Sun, 
  Palette,
  MessageSquare,
  Info,
  Star,
  ChevronRight
} from 'lucide-react-native';
import Screen from '../layout/Screen';

type SettingsNavigationProp = StackNavigationProp<RootStackParamList, 'Settings'>;

interface Props { navigation: SettingsNavigationProp; }

// --- Settings Section ---
interface SettingsSectionProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const SettingsSection: React.FC<SettingsSectionProps> = ({ title, subtitle, children }) => (
  <View style={styles.sectionContainer}>
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionSubtitle}>{subtitle}</Text>
    </View>
    <View style={styles.sectionContent}>{children}</View>
  </View>
);

// --- Settings Item ---
interface SettingsItemProps {
  icon: React.ComponentType<any>;
  label: string;
  action?: 'toggle' | 'navigate' | 'color';
  initialChecked?: boolean;
  disabled?: boolean;
  color?: string;
  onPress?: () => void;
}

const SettingsItem: React.FC<SettingsItemProps> = ({ icon: Icon, label, action, initialChecked, disabled, color, onPress }) => {
  const [isEnabled, setIsEnabled] = useState(initialChecked || false);

  const renderAction = () => {
    switch(action) {
      case 'toggle':
        return (
          <Switch
            value={isEnabled}
            onValueChange={setIsEnabled}
            disabled={disabled}
          />
        );
      case 'navigate':
        return <ChevronRight size={20} color="#B0B0B0" />;
      case 'color':
        return (
          <View style={styles.colorWrapper}>
            <View style={[styles.colorCircle, { backgroundColor: color }]} />
            <ChevronRight size={20} color="#B0B0B0" />
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <TouchableOpacity
      disabled={disabled || !onPress}
      onPress={onPress}
      style={[
        styles.itemContainer,
        (action === 'navigate' || action === 'color') && !disabled ? styles.itemPressable : null,
        disabled ? { opacity: 0.5 } : null
      ]}
    >
      <View style={styles.itemLeft}>
        <Icon size={22} color={disabled ? '#8C8C8C' : '#FF4C29'} />
        <Text style={[styles.itemLabel, disabled ? { color: '#8C8C8C' } : null]}>{label}</Text>
      </View>
      {renderAction()}
    </TouchableOpacity>
  );
};

// --- Main Screen ---
const Settings: React.FC<Props> = ({ navigation }) => {
  return (
    <Screen title="Settings">
      <ScrollView contentContainerStyle={{ paddingBottom: 40, gap: 24 }}>
        
        <SettingsSection 
          title="Privacy & Data"
          subtitle="ZeroInput never uploads your data—everything stays on your device."
        >
          <SettingsItem icon={Shield} label="Keep data local" action="toggle" initialChecked={true} disabled />
          <SettingsItem icon={BarChart3} label="Allow analytics (optional)" action="toggle" initialChecked={false} />
          <SettingsItem icon={Download} label="Export my learning data" action="navigate" onPress={() => {}} />
        </SettingsSection>

        <SettingsSection
          title="Learning Preferences"
          subtitle="Control how ZeroInput observes and adapts to your behavior."
        >
          <SettingsItem icon={BrainCircuit} label="Adaptive learning (on-device)" action="toggle" initialChecked />
          <SettingsItem icon={RotateCw} label="Reset learning history" action="navigate" onPress={() => {}} />
          <SettingsItem icon={Pause} label="Pause learning temporarily" action="toggle" initialChecked={false} />
        </SettingsSection>

        <SettingsSection
          title="Notifications"
          subtitle="Customize how predictions appear when you unlock your phone."
        >
          <SettingsItem icon={Bell} label="Show prediction popup" action="toggle" initialChecked />
          <SettingsItem icon={Timer} label="Countdown before opening (3s)" action="toggle" initialChecked />
          <SettingsItem icon={Vibrate} label="Sound / vibration on prediction" action="toggle" />
        </SettingsSection>

        <SettingsSection
          title="Interface"
          subtitle="Make the app look and feel the way you want."
        >
          <SettingsItem icon={Moon} label="Dark Mode" action="toggle" initialChecked />
          <SettingsItem icon={Sun} label="Light Mode" action="toggle" disabled />
          <SettingsItem icon={Palette} label="Accent Color" action="color" color="#FF4C29" />
        </SettingsSection>

        <SettingsSection
          title="Support"
          subtitle="Get help, give feedback, or learn more about the app."
        >
          <SettingsItem icon={MessageSquare} label="Send Feedback" action="navigate" onPress={() => navigation.navigate('Feedback')} />
          <SettingsItem icon={Info} label="About ZeroInput" action="navigate" onPress={() => {}} />
          <SettingsItem icon={Star} label="Rate this App" action="navigate" onPress={() => {}} />
        </SettingsSection>

      </ScrollView>
    </Screen>
  );
};

export default Settings;

// --- Styles ---
const styles = StyleSheet.create({
  sectionContainer: {
    backgroundColor: '#2C2C2E',
    borderRadius: 32,
    padding: 16,
  },
  sectionHeader: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#B0B0B0',
    marginTop: 2,
  },
  sectionContent: {
    marginTop: 8,
    gap: 8,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
  },
  itemPressable: {
    backgroundColor: 'rgba(60,60,65,0.5)',
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  itemLabel: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  colorWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  colorCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#3A3A3C',
  },
});