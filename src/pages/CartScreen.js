import { ScrollView, Text, View, TouchableOpacity } from "react-native"


import styles from "../../styles/index"

export default function CartScreen() {

  const cartData = [
    { id: '1', category: 'Frutas', price: 50.00, items: 5, color: '#C8E6C9', emoji: '🥑' },
    { id: '2', category: 'Diversos', price: 35.40, items: 6, color: '#90CAF9', emoji: '🧊' },
    { id: '3', category: 'Açougue', price: 56.44, items: 3, color: '#FFCDD2', emoji: '🍗' },
  ];

    const total = cartData.reduce((sum, item) => sum + item.price, 0);
  
    return (
      <View style={styles.containerFull}>
        <View style={styles.cartHeader}>
          <TouchableOpacity style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.cartTitle}>Meu carrinho</Text>
        </View>
  
        <ScrollView style={styles.cartContent} showsVerticalScrollIndicator={false}>
          {cartData.map(item => (
            <View key={item.id} style={styles.cartItem}>
              <View style={[styles.cartItemIcon, { backgroundColor: item.color }]}>
                <Text style={styles.cartItemEmoji}>{item.emoji}</Text>
              </View>
              <View style={styles.cartItemInfo}>
                <Text style={styles.cartItemName}>{item.category}</Text>
                <Text style={styles.cartItemDetails}>$ {item.price.toFixed(2)} • {item.items} itens</Text>
              </View>
              <TouchableOpacity style={styles.editButtonContainer}>
                <Text style={styles.editButton}>✏️ Editar</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
  
        <View style={styles.cartFooter}>
          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>Total a pagar</Text>
            <Text style={styles.totalAmount}>$ {total.toFixed(2)}</Text>
          </View>
          <TouchableOpacity style={styles.payButton}>
            <Text style={styles.payButtonText}>Pagar agora ?</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
