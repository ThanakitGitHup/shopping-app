import { View, Text, Image, TouchableOpacity, ScrollView, StatusBar } from "react-native";
import React from "react";

const Profile = () => {
  const menuItems = [
    { icon: "📦", label: "คำสั่งซื้อของฉัน", badge: "3" },
    { icon: "❤️", label: "สินค้าที่ถูกใจ", badge: "12" },
    { icon: "🎫", label: "คูปองของฉัน", badge: "5" },
    { icon: "📍", label: "ที่อยู่จัดส่ง", badge: null },
    { icon: "💳", label: "วิธีการชำระเงิน", badge: null },
    { icon: "⚙️", label: "ตั้งค่า", badge: null },
    { icon: "❓", label: "ช่วยเหลือ", badge: null },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="light-content" backgroundColor="#059669" />

      {/* Profile Header */}
      <View className="bg-emerald-600 px-5 pt-4 pb-20">
        <View className="flex-row items-center justify-between mb-4">
          <View>
            <Text className="text-emerald-100 text-sm">สวัสดี 👋</Text>
            <Text className="text-white text-2xl font-bold">Thanakit Shop</Text>
          </View>
          <TouchableOpacity className="bg-white/20 p-2 rounded-full">
            <Text className="text-white text-xl">🔔</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-4 -mt-16"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Profile Card */}
        <View className="bg-white rounded-3xl shadow-lg p-5 mb-6">
          <View className="items-center">
            <View className="relative">
              <Image
                className="w-24 h-24 rounded-full border-4 border-emerald-100"
                source={{
                  uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrfjeMW0d9Wo__gZeUjFU9_qboZ_TKocPg&s",
                }}
              />
              <View className="absolute bottom-0 right-0 bg-emerald-500 w-8 h-8 rounded-full items-center justify-center border-2 border-white">
                <Text className="text-white text-sm">✓</Text>
              </View>
            </View>
            <Text className="text-xl font-bold text-gray-800 mt-3">Nattapong Yaimakmak</Text>
            <Text className="text-gray-500 text-sm mt-1">nattapong56@gmail.com</Text>

            <TouchableOpacity className="bg-emerald-100 px-5 py-2 rounded-full mt-4">
              <Text className="text-emerald-700 font-semibold">✏️ แก้ไขโปรไฟล์</Text>
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View className="flex-row justify-around mt-6 pt-6 border-t border-gray-100">
            <View className="items-center">
              <Text className="text-2xl font-bold text-emerald-600">12</Text>
              <Text className="text-gray-500 text-sm mt-1">คำสั่งซื้อ</Text>
            </View>
            <View className="items-center">
              <Text className="text-2xl font-bold text-emerald-600">5</Text>
              <Text className="text-gray-500 text-sm mt-1">คูปอง</Text>
            </View>
            <View className="items-center">
              <Text className="text-2xl font-bold text-emerald-600">250</Text>
              <Text className="text-gray-500 text-sm mt-1">แต้มสะสม</Text>
            </View>
          </View>
        </View>

        {/* Shipping Address */}
        <View className="bg-white rounded-2xl shadow-sm p-4 mb-6 border border-gray-100">
          <View className="flex-row items-start">
            <Text className="text-2xl mr-3">🏠</Text>
            <View className="flex-1">
              <Text className="text-gray-800 font-semibold mb-1">ที่อยู่จัดส่งหลัก</Text>
              <Text className="text-gray-500 text-sm leading-5">
                เลขที่ 128/45 ซอยสุขสันต์ 5 ถนนลาดพร้าว แขวงคลองเจ้าคุณสิงห์ เขตลาดพร้าว กรุงเทพมหานคร 10310
              </Text>
            </View>
            <TouchableOpacity>
              <Text className="text-emerald-600 font-medium">แก้ไข</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Menu Items */}
        <View className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              className={`flex-row items-center justify-between p-4 ${index < menuItems.length - 1 ? 'border-b border-gray-100' : ''
                }`}
            >
              <View className="flex-row items-center">
                <Text className="text-xl mr-3">{item.icon}</Text>
                <Text className="text-gray-700 font-medium">{item.label}</Text>
              </View>
              <View className="flex-row items-center">
                {item.badge && (
                  <View className="bg-rose-500 px-2 py-0.5 rounded-full mr-2">
                    <Text className="text-white text-xs font-bold">{item.badge}</Text>
                  </View>
                )}
                <Text className="text-gray-400 text-lg">›</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          className="bg-white rounded-2xl shadow-sm p-4 mt-6 items-center border border-gray-100"
          onPress={() => alert("ออกจากระบบ")}
        >
          <Text className="text-rose-500 font-semibold">🚪 ออกจากระบบ</Text>
        </TouchableOpacity>

        {/* App Version */}
        <Text className="text-center text-gray-400 text-sm mt-6">
          Thanakit Shop v1.0.0
        </Text>
      </ScrollView>
    </View>
  );
};

export default Profile;