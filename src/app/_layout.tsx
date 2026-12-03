import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#0F4C5C' },
          headerTintColor: '#FFFFFF',
          contentStyle: { backgroundColor: '#F7F4EC' },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="category/[id]"
          options={{ title: 'Category', headerBackTitle: 'Home' }}
        />
      </Stack>
    </>
  );
}
