import { Tabs } from 'expo-router/js-tabs';
import { Image, StyleSheet } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#0F4C5C',
        tabBarInactiveTintColor: '#8A8F98',
        tabBarStyle: { backgroundColor: '#FFFFFF' },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../../../assets/images/tab-home.png')}
              style={[styles.icon, focused ? styles.iconActive : styles.iconInactive]}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../../../assets/images/tab-explore.png')}
              style={[styles.icon, focused ? styles.iconActive : styles.iconInactive]}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 24,
    height: 24,
  },
  iconActive: {
    tintColor: '#0F4C5C',
  },
  iconInactive: {
    tintColor: '#8A8F98',
  },
});
