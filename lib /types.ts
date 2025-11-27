import { Models } from "react-native-appwrite";

export interface Property extends Models.Document{
    name: string;
    type: string;
    description: string;
    address: string;
    image: string;
    price: number;
    bedrooms: number;
    rating: number; 
    geolocation: string;
    agent: string;
}