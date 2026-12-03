import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { products, type Product } from '../../data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} can't be added yet — the cart is coming soon.`);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.label}>Category #{category.id}</Text>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.count}>{categoryProducts.length} items available</Text>

          {categoryProducts.map((product) => (
            <View key={product.id} style={styles.cardWrapper}>
              <ProductCard product={product} onAdd={handleAdd} />
            </View>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.centered}>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>
            We couldn&apos;t find a category with ID &quot;{id ?? 'unknown'}&quot;. Go back and pick
            one from Home.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F4EC',
  },
  content: {
    padding: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#8A8F98',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F4C5C',
    marginTop: 4,
  },
  count: {
    fontSize: 14,
    color: '#4B5563',
    marginTop: 4,
    marginBottom: 16,
  },
  cardWrapper: {
    marginBottom: 14,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#B42318',
  },
  notFoundText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4B5563',
    textAlign: 'center',
    marginTop: 8,
  },
});
