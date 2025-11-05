import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../types/navigation";
import AsyncStorage from "@react-native-async-storage/async-storage";
import UsagePermission from '../utils/UsagePermission';

type OnboardingNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Onboarding"
>;

interface Props {
  navigation: OnboardingNavigationProp;
}


const onboardingSlides = [
  {
    icon: "phone-portrait-outline",
    title: "Welcome to ZeroInput",
    description:
      "Your new predictive assistant, ready to learn and adapt to your daily flow.",
  },
  {
    icon: "shield-checkmark-outline",
    title: "Private and Secure",
    description:
      "We learn from your device usage locally. Your data never leaves your device.",
  },
  {
    icon: "checkmark-circle-outline",
    title: "Let's Begin",
    description:
      "Grant access to usage data to unlock the full potential of predictive navigation.",
  },
];

const Onboarding: React.FC<Props> = ({ navigation }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPressed, setIsPressed] = useState(false);

  const handleNext = async () => {
    try {
      if (currentSlide < onboardingSlides.length - 1) {
        setCurrentSlide(currentSlide + 1);
      } else {
        await AsyncStorage.setItem("hasLaunched", "true");

        await UsagePermission.requestPermission();
        navigation.navigate("MainTabs");
      }
    } catch (error) {
      console.error("Error in handleNext:", error);
    }
  };

  const slide = onboardingSlides[currentSlide];

  return (
    <View style={styles.container}>

      {/* Main Content */}
      <View style={styles.contentContainer}>
        <View style={styles.iconContainer}>
          <Icon name={slide.icon} size={48} color="#FF4C29" />
        </View>

        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.description}>{slide.description}</Text>
      </View>

      {/* Indicator Dots */}
      <View style={styles.dotsContainer}>
        {onboardingSlides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentSlide && styles.activeDot,
            ]}
          />
        ))}
      </View>

      {/* Button */}
      <TouchableOpacity
        activeOpacity={0.9}
        disabled={false}
        onPressIn={() => setIsPressed(true)}
        onPressOut={() => setIsPressed(false)}
        onPress={handleNext}
        style={[
          styles.button,
          isPressed && styles.buttonPressed,
          false && styles.buttonDisabled,
        ]}
      >
        <Text style={styles.buttonText}>
          {currentSlide === onboardingSlides.length - 1 ? "Get Started" : "Next"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Onboarding;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1C1C1E",
    padding: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  bgCircleTop: {
    position: "absolute",
    top: -80,
    right: -80,
    width: 240,
    height: 240,
    backgroundColor: "rgba(255, 76, 41, 0.2)",
    borderRadius: 120,
    filter: "blur(30px)",
  } as any,
  bgCircleBottom: {
    position: "absolute",
    bottom: -80,
    left: -80,
    width: 240,
    height: 240,
    backgroundColor: "rgba(255, 76, 41, 0.1)",
    borderRadius: 120,
    filter: "blur(30px)",
  } as any,
  contentContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  iconContainer: {
    width: 96,
    height: 96,
    backgroundColor: "#2C2C2E",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: "#B0B0B0",
    textAlign: "center",
    maxWidth: 280,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#555",
    marginHorizontal: 4,
    transition: "all 0.3s",
  } as any,
  activeDot: {
    backgroundColor: "#FF4C29",
    width: 24,
  },
  button: {
    width: "100%",
    backgroundColor: "#FF4C29",
    paddingVertical: 16,
    borderRadius: 16,
    shadowColor: "#FF4C29",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonPressed: {
    transform: [{ scale: 0.97 }],
    shadowOpacity: 0.4,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});
