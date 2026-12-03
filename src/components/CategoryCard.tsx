import { Image, Pressable, StyleSheet, Text } from 'react-native';

import type { Category } from '../data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name} category`}>
      <Image
        source={{ uri: category.image }}
        style={styles.image}
        resizeMode="cover"
        accessibilityLabel={`${category.name} category image`}
      />
      <Text style={styles.name} numberOfLines={1}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E3DED1',
  },
  cardPressed: {
    opacity: 0.75,
  },
  image: {
    width: '100%',
    height: 110,
    backgroundColor: '#E8E2D3',
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2933',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
});
