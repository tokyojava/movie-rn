import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function SignInPage() {
    const { id } = useLocalSearchParams();
    return (
        <View>
            <Text>Property Details {id}</Text>
        </View>
    );
}

const styles = StyleSheet.create({

});