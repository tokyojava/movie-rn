import images from "@/constants/images";
import { Image, StyleSheet, Text, View } from "react-native";

export default function NoResults() {
    return (
        <View className="items-center my-5">
            <Image source={images.noResult} className="2-11/12 h-80" resizeMode="contain" />
            <Text className="text-2xl font-rubik-bold text-black-300 mt-5">No Results</Text>
        </View>
    );
}

const styles = StyleSheet.create({

});