/**
 * Single data-access entry point for the UI.
 *
 * Picks the backend at startup:
 *  - Appwrite, when EXPO_PUBLIC_APPWRITE_PROJECT_ID is set
 *  - the local demo backend (lib/mock-backend.ts) otherwise
 *
 * `require` keeps the Appwrite SDK from initialising at all in demo mode.
 */
import { isDemoMode } from "./config";
import type * as Backend from "./mock-backend";

const backend: typeof Backend = isDemoMode ? require("./mock-backend") : require("./appwrite");

export const {
    signIn,
    signOut,
    createUser,
    getCurrentUser,
    getMenu,
    getCategories,
    getMenuItem,
    getMenuCustomizations,
    getImageUrl,
} = backend;

export { isDemoMode };
