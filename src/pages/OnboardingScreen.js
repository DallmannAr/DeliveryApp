import {  Text, View, TouchableOpacity } from "react-native"


import styles from "../../styles/index"

export default function OnboardingScreen({onStart}) {

  return(
    <View style={styles.container}>
      <View style={styles.onboardingContent}>
        <View style={styles.bagContainer}>
          <Text style={styles.bagEmoji}>🛍️</Text>
          <Text style={[styles.productEmoji, { top: 20, right: 30, fontSize: 40 }]}>🥖</Text>
          <Text style={[styles.productEmoji, { top: 40, left: 20, fontSize: 35 }]}>🍎</Text>
          <Text style={[styles.productEmoji, { bottom: 60, left: 40, fontSize: 30 }]}>🍏</Text>
          <Text style={[styles.productEmoji, { bottom: 50, right: 40, fontSize: 35 }]}>🧊</Text>
        </View>
        
        <Text style={styles.onboardingTitle}>Entregamos mantimentos à sua porta</Text>
        <Text style={styles.onboardingDescription}>
          A mercearia oferece vegetais e frutas frescas.{'\n'}
          Encomende itens frescos na mercearia.
        </Text>
        
        <TouchableOpacity style={styles.startButton} onPress={onStart}>
          <Text style={styles.startButtonText}>INICIAR</Text>
          <Text style={styles.startButtonArrow}>→</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
  