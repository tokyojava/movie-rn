import * as Linking from 'expo-linking';
import { openAuthSessionAsync } from 'expo-web-browser';
import { Account, Avatars, Client, Databases, OAuthProvider, Query } from "react-native-appwrite";
import { APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID, DB_ID, TABLE_AGENTS_ID, TABLE_PROPERTIES_ID } from "../constants/env";

export const client = new Client()
    .setProject(APPWRITE_PROJECT_ID)
    .setEndpoint(APPWRITE_ENDPOINT)
    .setPlatform("com.oliver");

export const avatar = new Avatars(client);
export const account = new Account(client);
export const databases = new Databases(client);

export async function login() {
    try {
        const redirectUri = Linking.createURL("/");

        const response = await account.createOAuth2Token(
            OAuthProvider.Google,
            redirectUri
        );
        if (!response) throw new Error("Create OAuth2 token failed");

        const browserResult = await openAuthSessionAsync(
            response.toString(),
            redirectUri
        );
        if (browserResult.type !== "success")
            throw new Error("Create OAuth2 token failed");

        const url = new URL(browserResult.url);
        const secret = url.searchParams.get("secret")?.toString();
        const userId = url.searchParams.get("userId")?.toString();
        if (!secret || !userId) throw new Error("Create OAuth2 token failed");

        const session = await account.createSession(userId, secret);
        if (!session) throw new Error("Failed to create session");

        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}

export async function logout() {
    try {
        await account.deleteSession("current");
        return true;
    } catch (error) {
        console.error("Logout error:", error);
    }
}

export async function getUser() {
    try {
        const user = await account.get();
        console.log("In getUser, user is", user);
        if (user.$id) {
            return {
                ...user,
                avatar: avatar.getInitials(user.name).toString(),
            }
        }
        return user;
    } catch (error) {
        console.error("Get user error:", error);
        return null;
    }
}

export async function getLatestProperties() {
    try {
        const result = await databases.listDocuments(
            DB_ID,
            TABLE_PROPERTIES_ID,
            [
                Query.orderAsc('$createdAt'),
                Query.limit(5),
            ]
        )
        await new Promise(resolve => setTimeout(resolve, 2000)); // --- IGNORE ---
        return result.documents;
    } catch (error) {
        console.error("Get latest properties error:", error);
        return [];
    }
}

export async function getProperties({ filter, query, limit }: {
    filter: string;
    query: string;
    limit?: number;
}) {
    try {
        const buildQuery = [
            Query.orderAsc('$createdAt'),
        ]
        if (filter && filter !== 'All') {
            buildQuery.push(Query.equal('type', filter));
        }
        if (query) {
            buildQuery.push(
                Query.or(
                    [
                        Query.search('name', query),
                        Query.search('address', query),
                        Query.search('type', query),
                    ]
                )
            );
        }
        if (limit) {
            buildQuery.push(Query.limit(limit));
        }

        await new Promise(resolve => setTimeout(resolve, 2000)); // --- IGNORE ---
        const results = await databases.listDocuments(
            DB_ID,
            TABLE_PROPERTIES_ID,
            buildQuery
        );
        console.log("In getProperties, results are", results.total);
        return results.documents;
    } catch (error) {
        console.error("Get properties error:", error);
        return [];
    }
}

export async function getPropertyById({ id }: { id: string }) {
    try {
        const result = await databases.getDocument(
            DB_ID,
            TABLE_PROPERTIES_ID,
            id
        );
        // 如果属性里包含 agent 字段（为 agents 集合的文档 ID），一并查询代理人详情
        let agent: any = null;
        const agentId = (result as any)?.agent;
        if (typeof agentId === 'string' && agentId.length > 0) {
            try {
                agent = await databases.getDocument(DB_ID, TABLE_AGENTS_ID, agentId);
            } catch (e) {
                console.warn('Fetch agent failed for id', agentId, e);
            }
        }

        return { ...result, agent } as any;
    } catch (error) {
        console.error("Get property by id error:", error);
        return null;
    }
}