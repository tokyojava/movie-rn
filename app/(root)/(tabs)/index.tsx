import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Text className="font-rubik text-black text-3xl">Welcome to ReState</Text>
            <Link className="mt-5" href="/sign-in">Sign In123</Link>
            <Link className="mt-5" href="/properties/123">Go to Property 123</Link>
            <Link className="mt-5" href="/explore">Go to Explore Tabii</Link>
            <Link className="mt-5" href="/profile">Go to Profile Tab</Link>
        </View>
    );
}
