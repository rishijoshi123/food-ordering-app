import { Alert, Platform } from "react-native";

/**
 * Cross-platform alert. React Native Web's `Alert.alert` is a no-op,
 * so on the web we fall back to the browser's own dialog.
 */
export const notify = (title: string, message?: string) => {
    if (Platform.OS === "web") {
        if (typeof window !== "undefined") window.alert(message ? `${title}\n\n${message}` : title);
        return;
    }
    Alert.alert(title, message);
};
