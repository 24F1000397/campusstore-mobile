import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '../../components/CategoryCard';
import { categories, type Category } from '../../data/categories';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {/* Header: app identity + campus location */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>CS</Text>
            </View>
            <View style={styles.brandText}>
              <Text style={styles.appName}>CampusStore</Text>
              <Text style={styles.tagline}>Ready for your next class</Text>
            </View>
          </View>

          <View style={styles.locationRow}>
            <Text style={styles.locationLabel}>Delivering to</Text>
            <Text style={styles.locationValue}>Main Campus · Hostel Block C</Text>
          </View>
        </View>

        {/* Search area (controlled with useState) */}
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#7A8088"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Text style={styles.clearButtonText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {trimmedQuery.length > 0 && (
          <Text style={styles.searchPreview}>
            Searching for: <Text style={styles.searchPreviewQuery}>{trimmedQuery}</Text>
          </Text>
        )}

        {/* Category section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionText}>
            From lecture-ready stationery to late-night snacks and hostel room basics, find
            everything you need between classes.
          </Text>

          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F4C5C',
  },
  scroll: {
    flex: 1,
    backgroundColor: '#F7F4EC',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  header: {
    backgroundColor: '#0F4C5C',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#F2A541',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  logoText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F4C5C',
  },
  brandText: {
    flex: 1,
  },
  appName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  tagline: {
    fontSize: 14,
    color: '#D7E6EA',
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  locationLabel: {
    fontSize: 13,
    color: '#D7E6EA',
  },
  locationValue: {
    flexShrink: 1,
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'right',
  },
  searchBox: {
    marginHorizontal: 20,
    marginTop: -20,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E3DED1',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: 16,
    color: '#1F2933',
  },
  clearButton: {
    marginLeft: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: '#F2A541',
  },
  clearButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F4C5C',
  },
  searchPreview: {
    marginHorizontal: 20,
    marginTop: 12,
    fontSize: 14,
    color: '#4B5563',
  },
  searchPreviewQuery: {
    fontWeight: '700',
    color: '#0F4C5C',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 28,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1F2933',
  },
  sectionText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4B5563',
    marginTop: 6,
  },
});
