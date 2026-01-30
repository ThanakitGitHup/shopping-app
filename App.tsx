import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import MainPage from './pages/MainPage';
import ProductDetail from "./pages/ProductDetail";
import ShoppingCart from "./pages/ShoppingCart";
import { NavigationContainer } from "@react-navigation/native";
import UserProfile from "./pages/UserProfile";
import { View, Text } from 'react-native';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator()

// Custom Header Component
const CustomHeader = () => (
  <View className="bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-4 pt-12">
    <Text className="text-white text-2xl font-bold tracking-wider">Thanakit Shop</Text>
    <Text className="text-emerald-100 text-sm mt-1">สินค้าคุณภาพ ราคาคุ้มค่า</Text>
  </View>
);

export default function App() {

  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{
        tabBarActiveTintColor: '#059669',
        tabBarInactiveTintColor: '#9ca3af',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 0,
          elevation: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.1,
          shadowRadius: 12,
          height: 75,
          paddingBottom: 12,
          paddingTop: 10,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          position: 'absolute',
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        }
      }}>
        <Tab.Screen name="Home" options={{
          title: 'หน้าหลัก', headerShown: false, tabBarIcon: ({ color, size }) => (
            <View className="items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
            </View>
          )
        }}>
          {() => (
            <Stack.Navigator
              screenOptions={{
                headerStyle: {
                  backgroundColor: '#059669',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                  fontWeight: 'bold',
                  fontSize: 20,
                },
                headerShadowVisible: false,
              }}>
              <Stack.Screen
                name="MainPage"
                component={MainPage}
                options={{
                  headerTitle: 'Thanakit Shop',
                }}
              />
              <Stack.Screen
                name="ProductDetail"
                component={ProductDetail}
                options={{
                  headerTitle: 'รายละเอียดสินค้า',
                }}
              />
            </Stack.Navigator>
          )}
        </Tab.Screen>
        <Tab.Screen name="Cart" component={ShoppingCart} options={{
          title: 'ตะกร้า',
          headerTitle: "ตะกร้าสินค้า",
          headerStyle: {
            backgroundColor: '#059669',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 20,
          },
          headerShadowVisible: false,
          tabBarIcon: ({ color, size }) => (
            <View className="items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
            </View>
          ),
          tabBarBadge: 3,
          tabBarBadgeStyle: {
            backgroundColor: '#f43f5e',
            color: '#fff',
            fontSize: 11,
            fontWeight: 'bold',
          }
        }} />

        <Tab.Screen name="Profile" component={UserProfile} options={{
          title: 'โปรไฟล์',
          headerTitle: "โปรไฟล์ของฉัน",
          headerStyle: {
            backgroundColor: '#059669',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 20,
          },
          headerShadowVisible: false,
          tabBarIcon: ({ color, size }) => (
            <View className="items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </View>
          )
        }} />

      </Tab.Navigator>
    </NavigationContainer>
  );
}