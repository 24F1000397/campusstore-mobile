import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '../data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      {imageFailed ? (
        <View style={[styles.image, styles.imageFallback]}>
          <Text style={styles.imageFallbackText}>{product.name}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={`${product.name} image`}
          onError={() => setImageFailed(true)}
        />
      )}
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>

        <View style={styles.footer}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
            onPress={() => onAdd(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}>
            <Text style={styles.addButtonText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E3DED1',
  },
  image: {
    width: '100%',
    height: 130,
    backgroundColor: '#E8E2D3',
  },
  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  imageFallbackText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F4C5C',
    textAlign: 'center',
  },
  body: {
    padding: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2933',
    lineHeight: 20,
    minHeight: 40,
  },
  quantity: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  price: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F4C5C',
  },
  addButton: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#0F4C5C',
    backgroundColor: '#FFFFFF',
  },
  addButtonPressed: {
    backgroundColor: '#E6F0F2',
  },
  addButtonText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F4C5C',
  },
});
