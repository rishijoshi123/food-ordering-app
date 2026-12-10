import { create } from 'zustand';
import {User} from "@/type";
import {getCurrentUser, signOut} from "@/lib/api";
import {useCartStore} from "@/store/cart.store";

type AuthState = {
    isAuthenticated: boolean;
    user: User | null;
    isLoading: boolean;

    setIsAuthenticated: (value: boolean) => void;
    setUser: (user: User | null) => void;
    setLoading: (loading: boolean) => void;

    /** `silent` refreshes the user without showing the app-wide loading state. */
    fetchAuthenticatedUser: (silent?: boolean) => Promise<void>;
    logout: () => Promise<void>;
}

const useAuthStore = create<AuthState>((set) => ({
    isAuthenticated: false,
    user: null,
    isLoading: true,

    setIsAuthenticated: (value) => set({ isAuthenticated: value }),
    setUser: (user) => set({ user }),
    setLoading: (value) => set({isLoading: value}),

    fetchAuthenticatedUser: async (silent = false) => {
        if(!silent) set({isLoading: true});

        try {
            const user = await getCurrentUser();

            if(user) set({ isAuthenticated: true, user: user as User })
            else set( { isAuthenticated: false, user: null } );
        } catch (e) {
            console.log('fetchAuthenticatedUser error', e);
            set({ isAuthenticated: false, user: null })
        } finally {
            if(!silent) set({ isLoading: false });
        }
    },

    logout: async () => {
        try {
            await signOut();
        } finally {
            useCartStore.getState().clearCart();
            set({ isAuthenticated: false, user: null });
        }
    },
}))

export default useAuthStore;
