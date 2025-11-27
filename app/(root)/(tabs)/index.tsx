import { Card, FeaturedCard } from "@/components/Cards";
import Filters from "@/components/Filters";
import NoResults from "@/components/NoResults";
import Search from "@/components/Search";
import icons from "@/constants/icons";
import images from "@/constants/images";
import { getLatestProperties, getProperties } from "@/lib /appwrite";
import { useAppwrite } from "@/lib /useAppwrite";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
    const params = useLocalSearchParams<{ query?: string; filter?: string }>();

    const { data: latestProperties, loading: latestLoading } = useAppwrite({
        fn: getLatestProperties,
        defaultValue: [],
    })

    const { data: properties, loading, refetch } = useAppwrite({
        fn: getProperties,
        defaultValue: [],
        params: {
            filter: params.filter!,
            query: params.query!,
            limit: 6,
        },
        skip: true
    });

    useEffect(() => {
        refetch({
            filter: params.filter!,
            query: params.query!,
            limit: 6,
        })

    }, [params.filter, params.query])

    const handleClick = (id: string) => {
        router.push(`/properties/${id}`);
    }

    return (
        <SafeAreaView className="bg-white h-full">
            {/* <Button title="Seed" onPress={seed} /> */}
            <FlatList
                data={properties}
                renderItem={({ item }) => (
                    <Card item={item as any} onPress={() => handleClick(item.$id)} />
                )}
                ListEmptyComponent={
                    loading ? <ActivityIndicator size="large" color="#0000ff" className="text-primary-300 mt-5" /> : <NoResults />
                }
                numColumns={2}
                contentContainerClassName="pb-32"
                columnWrapperClassName="flex gap-5 px-5"
                keyExtractor={(item) => item.$id}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={<View className="px-5">
                    <View className="flex-row items-center mt-5 justify-between">
                        <View className="flex-row items-center">
                            <Image source={images.avatar} className="size-12 rounded-full" />
                            <View className="flex-col items-start ml-2 justify-center">
                                <Text className="text-xs font-rubik text-black-100">Good Morning</Text>
                                <Text className="text-base font-rubik-medium text-black-300">Adrian</Text>
                            </View>
                        </View>
                        <Image source={icons.bell} className="size-6" />
                    </View>
                    <Search />

                    <View className="flex-row items-center justify-between my-5">
                        <Text className="text-xl font-rubik-bold text-black-300">Featured</Text>
                        <TouchableOpacity>
                            <Text className="text-base font-rubik-bold text-primary-300">See all</Text>
                        </TouchableOpacity>
                    </View>

                    <View className="flex-row gap-5 mt-5">
                        <FlatList
                            data={latestProperties}
                            renderItem={({ item }) => (
                                <FeaturedCard item={item as any} onPress={() => handleClick(item.$id)} />
                            )}
                            keyExtractor={(item) => item.$id}
                            contentContainerClassName="flex gap-5 mt-5 "
                            horizontal
                            showsHorizontalScrollIndicator={false}
                        />
                    </View>

                    <View className="flex-row items-center justify-between my-5">
                        <Text className="text-xl font-rubik-bold text-black-300">Our Recommendation</Text>
                        <TouchableOpacity>
                            <Text className="text-base font-rubik-bold text-primary-300">See all</Text>
                        </TouchableOpacity>
                    </View>


                    <Filters />

                </View>}
            />
        </SafeAreaView>
    );
}
