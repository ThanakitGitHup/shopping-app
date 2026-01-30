import {
  ScrollView,
  Image,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from "react-native";
import React, { useState } from "react";
import { products } from "../data/items";

const MainPage = ({ navigation }: any) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="light-content" backgroundColor="#059669" />

      {/* Hero Section */}
      <View className="bg-emerald-600 px-5 pb-6 pt-2">
        <View className="mb-4">
          <Text className="text-white text-lg font-medium">ยินดีต้อนรับสู่</Text>
          <Text className="text-white text-3xl font-bold tracking-wide">Thanakit Shop</Text>
          <Text className="text-emerald-100 text-sm mt-1">🎉 สินค้าคุณภาพ ราคาสุดคุ้ม!</Text>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-white rounded-2xl px-4 py-3 shadow-lg">
          <Text className="text-gray-400 mr-2">🔍</Text>
          <TextInput
            className="flex-1 text-gray-800 text-base"
            placeholder="ค้นหาสินค้าที่ต้องการ..."
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Categories Quick Access */}
      <View className="px-5 py-4">
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className="flex-row gap-3">
            <TouchableOpacity className="bg-emerald-100 px-5 py-2.5 rounded-full">
              <Text className="text-emerald-700 font-semibold">📱 ไอที</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-orange-100 px-5 py-2.5 rounded-full">
              <Text className="text-orange-700 font-semibold">👕 แฟชั่น</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-blue-100 px-5 py-2.5 rounded-full">
              <Text className="text-blue-700 font-semibold">🏠 ของใช้</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-pink-100 px-5 py-2.5 rounded-full">
              <Text className="text-pink-700 font-semibold">💄 ความงาม</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-purple-100 px-5 py-2.5 rounded-full">
              <Text className="text-purple-700 font-semibold">⚡ โปรโมชั่น</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>

      {/* Products Section */}
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-gray-800 text-xl font-bold">สินค้าแนะนำ</Text>
          <TouchableOpacity>
            <Text className="text-emerald-600 font-semibold">ดูทั้งหมด →</Text>
          </TouchableOpacity>
        </View>

        {/* Product Grid */}
        <View className="flex-row flex-wrap justify-between">
          {filteredProducts.map((p) => (
            <TouchableOpacity
              key={p.id}
              onPress={() => navigation.navigate("ProductDetail", { product: p })}
              className="w-[48%] mb-4"
            >
              <View className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
                <View className="relative">
                  <Image
                    source={{ uri: p.image }}
                    style={{ width: "100%", height: 160 }}
                    resizeMode="cover"
                  />
                  <View className="absolute top-2 left-2 bg-rose-500 px-2 py-1 rounded-lg">
                    <Text className="text-white text-xs font-bold">HOT</Text>
                  </View>
                </View>
                <View className="p-3">
                  <Text
                    className="text-gray-800 font-semibold text-sm mb-1"
                    numberOfLines={2}
                  >
                    {p.name}
                  </Text>
                  <View className="flex-row items-center justify-between">
                    <Text className="text-emerald-600 font-bold text-lg">
                      ฿{p.price.toLocaleString()}
                    </Text>
                  </View>
                  <View className="flex-row items-center mt-2 gap-2">
                    <View className="bg-amber-100 px-2 py-0.5 rounded">
                      <Text className="text-amber-700 text-xs font-medium">ส่งฟรี</Text>
                    </View>
                    <Text className="text-gray-400 text-xs">
                      ขาย {Math.floor(Math.random() * 1000)}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {filteredProducts.length === 0 && (
          <View className="items-center py-10">
            <Text className="text-6xl mb-4">🔍</Text>
            <Text className="text-gray-500 text-lg">ไม่พบสินค้าที่ค้นหา</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default MainPage;
