
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

const flowers = [
  { id: '1', name: 'Red Roses', price: 150, emoji: '🌹' },
  { id: '2', name: 'Tulips', price: 180, emoji: '🌷' },
  { id: '3', name: 'Sunflowers', price: 120, emoji: '🌻' },
];

export default function FlowerShopHomeScreen() {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState('');

  const addToCart = (flower) => {
    setMessage('');

    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === flower.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === flower.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...flower, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = () => {
    if (cart.length === 0) {
      setMessage('Please add flowers to your cart first.');
      return;
    }

    setMessage(
      `Order placed successfully! Total: ₱${totalPrice.toFixed(2)}. Thank you for shopping! 🌸`
    );

    setCart([]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🌸 Bloom Flower Shop</Text>
        <Text style={styles.subtitle}>
          Beautiful flowers for every occasion.
        </Text>
      </View>

      <Text style={styles.heading}>Our Flowers</Text>

      {flowers.map((flower) => (
        <View style={styles.card} key={flower.id}>
          <Text style={styles.flower}>
            {flower.emoji}
          </Text>

          <Text style={styles.name}>
            {flower.name}
          </Text>

          <Text style={styles.price}>
            ₱{flower.price.toFixed(2)}
          </Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => addToCart(flower)}
          >
            <Text style={styles.buttonText}>
              + Add to Cart
            </Text>
          </TouchableOpacity>
        </View>
      ))}

      <View style={styles.cartContainer}>
        <Text style={styles.heading}>
          🛒 My Shopping Cart
        </Text>

        <Text style={styles.cartInfo}>
          Total Items: {totalItems}
        </Text>

        {cart.length === 0 ? (
          <Text style={styles.empty}>
            Your cart is empty.
          </Text>
        ) : (
          cart.map((item) => (
            <View style={styles.cartItem} key={item.id}>
              <View>
                <Text style={styles.cartName}>
                  {item.emoji} {item.name}
                </Text>

                <Text style={styles.cartPrice}>
                  ₱{item.price} x {item.quantity}
                </Text>
              </View>

              <View style={styles.quantityButtons}>
                <TouchableOpacity
                  style={styles.smallButton}
                  onPress={() => removeFromCart(item.id)}
                >
                  <Text style={styles.buttonText}>-</Text>
                </TouchableOpacity>

                <Text style={styles.quantity}>
                  {item.quantity}
                </Text>

                <TouchableOpacity
                  style={styles.smallButton}
                  onPress={() => addToCart(item)}
                >
                  <Text style={styles.buttonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        <Text style={styles.total}>
          Total: ₱{totalPrice.toFixed(2)}
        </Text>

        <TouchableOpacity
          style={styles.orderButton}
          onPress={placeOrder}
        >
          <Text style={styles.buttonText}>
            PLACE ORDER
          </Text>
        </TouchableOpacity>

        {message !== '' && (
          <Text style={styles.message}>
            {message}
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F5',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 30,
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#E75480',
    textAlign: 'center',
  },
  subtitle: {
    color: '#888',
    marginTop: 10,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#D6336C',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F4B6C2',
  },
  flower: {
    fontSize: 55,
  },
  name: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#D6336C',
    marginTop: 8,
  },
  price: {
    fontSize: 16,
    color: '#777',
    marginVertical: 10,
  },
  addButton: {
    backgroundColor: '#E75480',
    padding: 12,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  cartContainer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginTop: 15,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#F4B6C2',
  },
  cartInfo: {
    color: '#777',
    marginBottom: 12,
  },
  empty: {
    color: '#999',
    marginVertical: 15,
  },
  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#FCE4EC',
  },
  cartName: {
    fontWeight: 'bold',
    color: '#D6336C',
  },
  cartPrice: {
    color: '#888',
    marginTop: 5,
  },
  quantityButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  smallButton: {
    backgroundColor: '#E75480',
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    fontWeight: 'bold',
    color: '#333',
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D6336C',
    marginTop: 20,
    marginBottom: 15,
  },
  orderButton: {
    backgroundColor: '#C2185B',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  message: {
    color: '#D6336C',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
  },
});
