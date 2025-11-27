import { settings } from "@/constants/data";
import icons from "@/constants/icons";
import images from "@/constants/images";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function SettingItem({ icon, title, onPress, textStyle, showArrow = true }: {
  icon: any,
  title: string,
  onPress?: () => void,
  textStyle?: string,
  showArrow?: boolean
}) {
  return (
    <TouchableOpacity className="flex-row items-center justify-between py-3" onPress={onPress}>
      <View className="flex-row items-center gap-3" >
        <Image source={icon} className="size-6" />
        <Text className="text-lg font-rubik-medium text-black-300">{title}</Text>
      </View>
      {showArrow && <Image source={icons.rightArrow} className="size-5" />}
    </TouchableOpacity>
  )
}

export default function Profile() {
  return (
    <SafeAreaView className="h-full bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-32 px-7"
      >
        <View className="flex flex-row items-center justify-between mt-5">
          <Text className="font-rubik text-xl">Profile</Text>
          <Image source={icons.bell} className="size-5" />
        </View>

        <View className="flex-row justify-center mt-5">
          <View className="flex-col items-center relative m-5">
            <Image source={images.avatar} className="size-44 relative rounded-full" />
            <TouchableOpacity className="absolute bottom-9 right-2">
              <Image source={icons.edit} className="size-9" />
            </TouchableOpacity>
            <Text className="text-2xl font-rubik-bold mt-2">
              Adrian | JSM
            </Text>
          </View>
        </View>
        <View className="flex-col mt-10">
          <SettingItem
            icon={icons.calendar}
            title="My Bookings"
          />
          <SettingItem
            icon={icons.wallet}
            title="Payments"
          />
        </View>


        <View className="flex-col mt-5 border-t pt-5">
          {settings.slice(2).map((item, index) => (
            <SettingItem
              key={index}
              icon={item.icon}
              title={item.title}
              showArrow
            />
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

