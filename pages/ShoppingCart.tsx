import { View, Text, ScrollView, TouchableOpacity, Image, StatusBar } from "react-native";
import React from "react";
import { products } from "../data/items";

const ShoppingCart = () => {
  const cartItems = products.slice(0, 3);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="light-content" backgroundColor="#059669" />

      {/* Cart Header Info */}
      <View className="bg-emerald-600 px-5 py-4">
        <View className="flex-row items-center justify-between">
          <Text className="text-white text-lg">
            🛒 มี <Text className="font-bold">{cartItems.length}</Text> รายการ
          </Text>
          <TouchableOpacity>
            <Text className="text-emerald-100 text-sm">แก้ไข</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-4 pt-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 200 }}
      >
        {/* Cart Items */}
        {cartItems.map((p, index) => (
          <View
            key={p.id}
            className="bg-white rounded-2xl shadow-sm mb-4 overflow-hidden border border-gray-100"
          >
            <View className="flex-row p-4">
              {/* Product Image */}
              <View className="relative">
                <Image
                  source={{ uri: p.image }}
                  style={{ width: 100, height: 100 }}
                  className="rounded-xl"
                  resizeMode="cover"
                />
                <View className="absolute -top-1 -left-1 bg-emerald-500 w-6 h-6 rounded-full items-center justify-center">
                  <Text className="text-white text-xs font-bold">{index + 1}</Text>
                </View>
              </View>

              {/* Product Info */}
              <View className="flex-1 ml-4 justify-between">
                <View>
                  <Text
                    className="text-gray-800 font-semibold text-base mb-1"
                    numberOfLines={2}
                  >
                    {p.name}
                  </Text>
                  <View className="flex-row items-center gap-2">
                    <View className="bg-amber-100 px-2 py-0.5 rounded">
                      <Text className="text-amber-700 text-xs">ส่งฟรี</Text>
                    </View>
                  </View>
                </View>

                <View className="flex-row items-center justify-between mt-3">
                  <Text className="text-emerald-600 font-bold text-xl">
                    ฿{p.price.toLocaleString()}
                  </Text>

                  {/* Quantity Control */}
                  <View className="flex-row items-center bg-gray-100 rounded-lg">
                    <TouchableOpacity className="px-3 py-2">
                      <Text className="text-gray-500 font-bold">−</Text>
                    </TouchableOpacity>
                    <Text className="text-gray-800 font-semibold px-2">1</Text>
                    <TouchableOpacity className="px-3 py-2">
                      <Text className="text-emerald-600 font-bold">+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>

            {/* Delete Button */}
            <TouchableOpacity className="bg-rose-50 py-2 items-center border-t border-gray-100">
              <Text className="text-rose-500 font-medium text-sm">🗑️ ลบออกจากตะกร้า</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* Coupon Section */}
        <View className="bg-white rounded-2xl shadow-sm p-4 mb-4 border border-gray-100">
          <TouchableOpacity className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Text className="text-2xl mr-3">🎟️</Text>
              <Text className="text-gray-700 font-semibold">ใช้คูปองส่วนลด</Text>
            </View>
            <Text className="text-gray-400 text-lg">›</Text>
          </TouchableOpacity>
        </View>

        {/* Price Summary */}
        <View className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
          <Text className="text-lg font-bold text-gray-800 mb-4">สรุปคำสั่งซื้อ</Text>

          <View className="flex-row justify-between mb-3">
            <Text className="text-gray-500">ราคาสินค้า ({cartItems.length} รายการ)</Text>
            <Text className="text-gray-800 font-medium">฿{subtotal.toLocaleString()}</Text>
          </View>

          <View className="flex-row justify-between mb-3">
            <Text className="text-gray-500">ค่าจัดส่ง</Text>
            <Text className="text-emerald-600 font-medium">ฟรี</Text>
          </View>

          <View className="h-px bg-gray-200 my-4" />

          <View className="flex-row justify-between">
            <Text className="text-gray-800 font-bold text-lg">ยอดรวมทั้งหมด</Text>
            <Text className="text-emerald-600 font-bold text-2xl">฿{total.toLocaleString()}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Checkout Bar */}
      <View className="absolute bottom-0 left-0 right-0 bg-white px-5 py-4 border-t border-gray-100 shadow-2xl">
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-gray-500">ยอดชำระเงิน</Text>
          <Text className="text-emerald-600 font-bold text-2xl">฿{total.toLocaleString()}</Text>
        </View>
        <TouchableOpacity
          onPress={() => alert("กำลังดำเนินการสั่งซื้อ...")}
          className="bg-emerald-600 rounded-xl py-4 items-center shadow-lg"
          activeOpacity={0.8}
        >
          <Text className="text-white font-bold text-lg">🛍️ สั่งซื้อเลย ({cartItems.length} รายการ)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ShoppingCart;
