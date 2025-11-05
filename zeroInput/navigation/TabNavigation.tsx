import React, { useEffect } from "react";
import { Alert } from "react-native";
import { createBottomTabNavigator, BottomTabNavigationOptions } from "@react-navigation/bottom-tabs";
import { RouteProp } from "@react-navigation/native";
import Icon from "react-native-vector-icons/Ionicons";
import Home from "../screens/Home";
import Settings from "../screens/Settings";
import Insights from "../screens/Insights";
import Feedback from "../screens/Feedback";
import UsagePermission from "../utils/UsagePermission";

export type TabParamList = {
  Home: undefined;
  Insights: undefined;
  Feedback: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigation = () => {

  useEffect(() => {
    const checkUsagePermission = async () => {
      try {
        const granted = await UsagePermission.checkPermission();

        if (!granted) {
          Alert.alert(
            "Permission Required",
            "This app requires Usage Access permission to function properly. Please enable it in your settings.",
            [
              {
                text: "Cancel",
                style: "cancel",
              },
              {
                text: "OK",
                onPress: async () => {
                  try {
                    await UsagePermission.requestPermission();
                  } catch (err) {
                    console.error("Error requesting permission:", err);
                  }
                },
              },
            ],
            { cancelable: true }
          );
        }
      } catch (error) {
        console.error("Error checking usage permission:", error);
      }
    };

    checkUsagePermission();
  }, []);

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
        tabBarIcon: ({ color, size }: { color: string; size: number }) => {
          let iconName = "home-outline";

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
