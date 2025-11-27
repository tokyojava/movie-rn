import { categories } from "@/constants/data";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity } from "react-native";

export default function Filter() {
    const params = useLocalSearchParams<{ filter?: string }>();
    const [category, setCategory] = useState(params.filter || "All");

    const handleCategoryChange = (newCategory: string) => { 
        if(category === newCategory) {
            setCategory("All");
            router.setParams({filter: "All"});
        }else{
            setCategory(newCategory);
            router.setParams({filter: newCategory});
        }
     };
    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
            className="mt-3 mb-2"    >
            {categories.map((item, index) => (
                <TouchableOpacity key={item.category}
                    className={`flex-col items-start mr-4 px-4 py-2 rounded-full ${category === item.category ? 'bg-primary-300' : 'bg-primary-100 border-primary-200'}`}
                    onPress={() => handleCategoryChange(item.category)}>
                    <Text className={`text-sm ${category === item.category ? 'font-rubik-bold text-white mt-0.5' : 'font-rubik text-black-300'}`}>
                        {item.title}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView >
    );
}
