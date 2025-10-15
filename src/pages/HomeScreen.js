import { ScrollView, Text, View, TouchableOpacity } from "react-native"

import styles from "../../styles/index"

export default function HomeScreen() {

  const categoriesData = [
    { id: '1', name: 'Frutas', color: '#C8E6C9', emoji: '🥑' },
    { id: '2', name: 'Diversos', color: '#90CAF9', emoji: '🧊' },
    { id: '3', name: 'Açougue', color: '#FFCDD2', emoji: '🍗' },
    { id: '4', name: 'Bebidas', color: '#80DEEA', emoji: '🥤' },
  ];
  

  const purchasesData = [
    { id: '1', category: 'Frutas', date: '27/05/2024', price: 50.00, items: 5, color: '#C8E6C9', emoji: '🥑' },
    { id: '2', category: 'Diversos', date: '20/05/2024', price: 35.40, items: 6, color: '#90CAF9', emoji: '🧊' },
    { id: '3', category: 'Açougue', date: '20/05/2024', price: 56.44, items: 3, color: '#FFCDD2', emoji: '🍗' },
  ];
  
  
    return (
    <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.locationContainer}>
          <Text style={styles.locationIcon}>📍</Text>
          <Text style={styles.locationText}>Taboão da Serra, SP</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👤</Text>
        </View>
      </View>
  
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeText}>Seja bem-vindo,</Text>
        <Text style={styles.questionText}>Vamos pedir itens fresquinhos para você?</Text>
      </View>
  
      <Text style={styles.sectionTitle}>Categorias</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.categoriesScroll}
        contentContainerStyle={styles.categoriesContent}
      >
        {categoriesData.map(category => (
          <TouchableOpacity 
            key={category.id} 
            style={[styles.categoryCard, { backgroundColor: category.color }]}
          >
            <Text style={styles.categoryEmoji}>{category.emoji}</Text>
            <Text style={styles.categoryName}>{category.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
  
      <Text style={styles.sectionTitle}>Minhas Compras</Text>
      {purchasesData.map(purchase => (
        <View key={purchase.id} style={styles.purchaseCard}>
          <View style={[styles.purchaseIcon, { backgroundColor: purchase.color }]}>
            <Text style={styles.purchaseEmoji}>{purchase.emoji}</Text>
          </View>
          <View style={styles.purchaseInfo}>
            <Text style={styles.purchaseName}>{purchase.category}</Text>
            <Text style={styles.purchaseDate}>{purchase.date}</Text>
          </View>
          <View style={styles.purchasePrice}>
            <Text style={styles.priceText}>$ {purchase.price.toFixed(2)}</Text>
            <Text style={styles.itemsText}>{purchase.items} itens</Text>
          </View>
        </View>
      ))}
      <View style={{ height: 20 }} />
    </ScrollView>
    );
};