import { Stack } from 'expo-router';
import { RootSiblingParent } from 'react-native-root-siblings';

export default function RootLayout() {
  return (
    <RootSiblingParent>
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#FF5722' }, 
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'ডেইলি উক্তি' }} />
      <Stack.Screen name="captions" options={{ title: 'ফেসবুক ক্যাপশন' }} />
      <Stack.Screen name="sera100" options={{ title: 'সেরা ১০০ উক্তি' }} />
      <Stack.Screen name="valentine" options={{ title: 'ভ্যালেন্টাইন স্পেশাল' }} />
      <Stack.Screen name="allukhti" options={{ title: 'সব উক্তি একসাথে' }} />
    </Stack>
    </RootSiblingParent>
  );
}