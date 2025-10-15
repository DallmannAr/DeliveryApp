import {  Text, View, TouchableOpacity, TextInput } from "react-native"
import { useState } from "react";

import styles from "../../styles/index"


export default function SearchScreen() {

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
  
  
 const [searchText, setSearchText] = useState('');
  
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.locationContainer}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.locationText}>Taboão da Serra, SP</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
        </View>
  
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar produtos..."
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor="#999"
          />
          <Text style={styles.searchIcon}>🔍</Text>
        </View>
  
        <View style={styles.categoriesGrid}>
          {categoriesData.map(category => (
            <TouchableOpacity 
              key={category.id} 
              style={[styles.categoryGridCard, { backgroundColor: category.color }]}
            >
              <Text style={styles.categoryGridEmoji}>{category.emoji}</Text>
              <Text style={styles.categoryGridName}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  };
  