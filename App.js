import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts } from 'expo-font';

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import SearchScreen from "./src/pages/SearchScreen";
import CartScreen from "./src/pages/CartScreen";
import HomeScreen from "./src/pages/HomeScreen";
import OnboardingScreen from "./src/pages/OnboardingScreen";
import styles from "./styles/index";

export default function App() {
  

  const [fontsLoaded] = useFonts({
    MontSerrat: require('./assets/fonts/Montserrat.ttf')});

  const [currentScreen, setCurrentScreen] = useState("Onboarding");

  const NavigationBar = ({ activeScreen, onNavigate }) => (
    <View style={styles.navBar}>
      <TouchableOpacity 
        style={styles.navButton} 
        onPress={() => onNavigate('Home')}
      >
        <Text style={[styles.navIcon, activeScreen === 'Home' && styles.navIconActive]}>🏠</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.navButton} 
        onPress={() => onNavigate('Search')}
      >
        <Text style={[styles.navIcon, activeScreen === 'Search' && styles.navIconActive]}>🔍</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.navButton} 
        onPress={() => onNavigate('History')}
      >
        <Text style={[styles.navIcon, activeScreen === 'History' && styles.navIconActive]}>📄</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.navButton} 
        onPress={() => onNavigate('Cart')}
      >
        <Text style={[styles.navIcon, activeScreen === 'Cart' && styles.navIconActive]}>🛒</Text>
      </TouchableOpacity>
    </View>
  );

  const renderScreen = () => {
    switch (currentScreen) {
      case "Onboarding":
        return <OnboardingScreen onStart={() => setCurrentScreen("Home")} />;
      case "Home":
        return <HomeScreen />;
      case "Search":
        return <SearchScreen />;
      case "Cart":
        return <CartScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <View style={styles.appContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      {renderScreen()}
      {currentScreen !== "Onboarding" && (
        <NavigationBar
          activeScreen={currentScreen}
          onNavigate={setCurrentScreen}
        />
      )}
    </View>
  );
}
