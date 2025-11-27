import { Card } from "@/components/Cards";
import Filter from "@/components/Filters";
import NoResults from "@/components/NoResults";
import Search from "@/components/Search";
import { getProperties } from "@/lib /appwrite";
import { useAppwrite } from "@/lib /useAppwrite";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Explore() {
  const params = useLocalSearchParams<{ query?: string; filter?: string }>();

  const { data: properties, loading, refetch } = useAppwrite({
    fn: getProperties,
    defaultValue: [],
    params: {
      filter: params.filter!,
      query: params.query!,
      limit: 20,
    },
    skip: true
  });

  useEffect(() => {
    refetch({
      filter: params.filter!,
      query: params.query!,
      limit: 20,
    })

  }, [params.filter, params.query])

  const handleClick = (id: string) => {
    router.push(`/properties/${id}`);
  }

  return (
    <SafeAreaView className="bg-white h-full">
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
        ListHeaderComponent={
          <View className="px-5">
            <Search />
            <View className="mt-5">
              <Filter />
              <Text>
                Found {properties?.length} {properties?.length === 1 ? 'property' : 'properties'}
              </Text>
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
}
