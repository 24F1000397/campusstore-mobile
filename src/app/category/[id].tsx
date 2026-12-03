import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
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

  // Invalid ID: no category matches, so show a separate "not found" view.
  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centered}>
          <View style={[styles.badge, styles.badgeError]}>
            <Text style={styles.badgeText}>?</Text>
          </View>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.message}>
            We couldn&apos;t find a category with ID &quot;{id ?? 'unknown'}&quot;. Go back and pick
            one from Home.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const itemCount = categoryProducts.length;

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <FlatList
        data={categoryProducts}
        renderItem={({ item }) => (
          <View style={styles.gridItem}>
            <ProductCard product={item} onAdd={handleAdd} />
          </View>
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.label}>Category #{category.id}</Text>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>
              {itemCount} {itemCount === 1 ? 'item' : 'items'} available
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <View style={[styles.badge, styles.badgeEmpty]}>
              <Text style={styles.badgeText}>0</Text>
            </View>
            <Text style={styles.emptyTitle}>No products here yet</Text>
            <Text style={styles.message}>
              {category.name} is a real category, but nothing has been stocked in it yet. Check
              back soon or browse another category.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F4EC',
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
  },
  header: {
    marginBottom: 16,
    paddingHorizontal: 4,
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
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  gridItem: {
    width: '48%',
  },
  emptyBox: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E3DED1',
    borderStyle: 'dashed',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1F2933',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  badge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  badgeEmpty: {
    backgroundColor: '#F2A541',
  },
  badgeError: {
    backgroundColor: '#B42318',
  },
  badgeText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#B42318',
  },
  message: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4B5563',
    textAlign: 'center',
    marginTop: 8,
  },
});
