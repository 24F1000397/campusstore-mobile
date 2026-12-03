import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.subtitle}>How CampusStore helps you between classes</Text>

        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>Browse by category</Text>
          <Text style={styles.tipText}>
            Stationery, snacks, study gear, bottles and room essentials — all in one place.
          </Text>
        </View>

        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>Check pack size and price</Text>
          <Text style={styles.tipText}>
            Every item shows its pack size and price in rupees before you head to the store.
          </Text>
        </View>

        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>Made for campus life</Text>
          <Text style={styles.tipText}>
            Picked for lectures, labs, library hours and hostel rooms.
          </Text>
        </View>
      </ScrollView>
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
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F4C5C',
  },
  subtitle: {
    fontSize: 15,
    color: '#4B5563',
    marginTop: 4,
    marginBottom: 16,
  },
  tipCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F2A541',
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2933',
  },
  tipText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4B5563',
    marginTop: 4,
  },
});
