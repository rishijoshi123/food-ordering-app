import {View, Text, TouchableOpacity} from 'react-native'
import {Link, router} from "expo-router";
import CustomInput from "@/components/CustomInput";
import CustomButton from "@/components/CustomButton";
import {useState} from "react";
import {isDemoMode, signIn} from "@/lib/api";
import {DEMO_USER} from "@/lib/config";
import {notify} from "@/lib/notify";
import useAuthStore from "@/store/auth.store";

const SignIn = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState(
        isDemoMode ? { email: DEMO_USER.email, password: DEMO_USER.password } : { email: '', password: '' }
    );
    const { fetchAuthenticatedUser } = useAuthStore();

    const submit = async () => {
        const { email, password } = form;

        if(!email || !password) return notify('Error', 'Please enter valid email address & password.');

        setIsSubmitting(true)

        try {
            await signIn({ email, password });
            // Update the auth store so the tabs layout lets the user in.
            await fetchAuthenticatedUser(true);

            router.replace('/');
        } catch(error: any) {
            notify('Error', error.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <View className="gap-10 bg-white rounded-lg p-5 mt-5">
            {isDemoMode && (
                <View className="demo-banner">
                    <Text className="body-medium text-dark-100">
                        Demo mode: runs fully in your browser, no backend needed.
                    </Text>
                    <Text className="body-regular text-gray-100 mt-1">
                        {DEMO_USER.email} / {DEMO_USER.password}
                    </Text>
                    <TouchableOpacity
                        onPress={() => setForm({ email: DEMO_USER.email, password: DEMO_USER.password })}
                        accessibilityRole="button"
                    >
                        <Text className="body-medium text-primary mt-2">Use demo account</Text>
                    </TouchableOpacity>
                </View>
            )}

            <CustomInput
                placeholder="Enter your email"
                value={form.email}
                onChangeText={(text) => setForm((prev) => ({ ...prev, email: text }))}
                label="Email"
                keyboardType="email-address"
            />
            <CustomInput
                placeholder="Enter your password"
                value={form.password}
                onChangeText={(text) => setForm((prev) => ({ ...prev, password: text }))}
                label="Password"
                secureTextEntry={true}
            />

            <CustomButton
                title="Sign In"
                isLoading={isSubmitting}
                onPress={submit}
            />

            <View className="flex justify-center mt-5 flex-row gap-2">
                <Text className="base-regular text-gray-100">
                    Don't have an account?
                </Text>
                <Link href="/sign-up" className="base-bold text-primary">
                    Sign Up
                </Link>
            </View>
        </View>
    )
}

export default SignIn
