import React from "react";
import { createBottomTabNavigator, BottomTabNavigationOptions } from "@react-navigation/bottom-tabs";
import { RouteProp } from "@react-navigation/native";
import Icon from "react-native-vector-icons/Ionicons";
import Home from "../screens/Home";
import Settings from "../screens/Settings";
import Insights from "../screens/Insights";
import Feedback from "../screens/Feedback";

/* ----------------------------- Type Definitions ----------------------------- */
export type TabParamList = {
  Home: undefined;
  Insights: undefined;
  Feedback: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={({
        route,
      }: {
        route: RouteProp<TabParamList, keyof TabParamList>;
      }): BottomTabNavigationOptions => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#1C1C1E",
          borderTopColor: "#2C2C2E",
          height: 60,
        },
        tabBarActiveTintColor: "#FF4C29",
        tabBarInactiveTintColor: "#888",
        tabBarIcon: ({
          color,
          size,
        }: {
          color: string;
          size: number;
        }) => {
          let iconName: string = "home-outline";

          if (route.name === "Home") iconName = "home-outline";
          else if (route.name === "Insights") iconName = "stats-chart-outline";
          else if (route.name === "Feedback") iconName = "chatbox-outline";
          else if (route.name === "Settings") iconName = "settings-outline";

          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Insights" component={Insights} />
      <Tab.Screen name="Feedback" component={Feedback} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
};

export default TabNavigation;