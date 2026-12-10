/**
 * Runtime configuration.
 *
 * If no Appwrite project id is provided, the app runs in DEMO MODE:
 * every screen works against a local, in-browser mock backend seeded from
 * `lib/data.ts`, so the web build can be hosted anywhere with no server.
 */
export const appwriteConfig = {
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT ?? "https://cloud.appwrite.io/v1",
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID ?? "",
    platform: process.env.EXPO_PUBLIC_APPWRITE_PLATFORM ?? "com.jsm.foodordering",
    databaseId: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID ?? "",
    bucketId: process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID ?? "",
    userCollectionId: process.env.EXPO_PUBLIC_APPWRITE_USER_COLLECTION_ID ?? "",
    categoriesCollectionId: process.env.EXPO_PUBLIC_APPWRITE_CATEGORIES_COLLECTION_ID ?? "",
    menuCollectionId: process.env.EXPO_PUBLIC_APPWRITE_MENU_COLLECTION_ID ?? "",
    customizationsCollectionId: process.env.EXPO_PUBLIC_APPWRITE_CUSTOMIZATIONS_COLLECTION_ID ?? "",
    menuCustomizationsCollectionId: process.env.EXPO_PUBLIC_APPWRITE_MENU_CUSTOMIZATIONS_COLLECTION_ID ?? "",
};

export const isDemoMode = !appwriteConfig.projectId;

/** Credentials of the pre-seeded demo account (demo mode only). */
export const DEMO_USER = {
    name: "Demo User",
    email: "demo@foodapp.dev",
    password: "demo1234",
};
