import {View, Text, Image, ScrollView, ImageSourcePropType} from 'react-native'
import {SafeAreaView} from "react-native-safe-area-context";
import {router} from "expo-router";

import CustomButton from "@/components/CustomButton";
import CustomHeader from "@/components/CustomHeader";
import {images} from "@/constants";
import {isDemoMode} from "@/lib/api";
import useAuthStore from "@/store/auth.store";
import {useCartStore} from "@/store/cart.store";

const ProfileField = ({ label, value, icon }: { label: string; value: string; icon: ImageSourcePropType }) => (
    <View className="profile-field">
        <View className="profile-field__icon">
            <Image source={icon} className="size-6" style={{ width: 22, height: 22 }} resizeMode="contain" tintColor="#FE8C00" />
        </View>
        <View className="flex-1">
            <Text className="body-medium text-gray-200">{label}</Text>
            <Text className="paragraph-semibold text-dark-100" numberOfLines={1}>{value}</Text>
        </View>
    </View>
);

const initialsOf = (name = '') =>
    name.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]!.toUpperCase()).join('') || '?';

const Profile = () => {
    const { user, logout } = useAuthStore();
    const { getTotalItems } = useCartStore();

    const memberSince = user?.$createdAt
        ? new Date(user.$createdAt).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })
        : '—';

    const handleLogout = async () => {
        await logout();
        router.replace('/sign-in');
    };

    return (
        <SafeAreaView className="bg-white h-full">
            <ScrollView contentContainerClassName="px-5 pt-5 pb-48">
                <CustomHeader title="Profile" />

                <View className="flex-center mb-8">
                    {user?.avatar ? (
                        <Image source={{ uri: user.avatar }} className="profile-avatar" resizeMode="cover" />
                    ) : (
                        <View className="profile-avatar bg-primary flex-center">
                            <Text className="h1-bold text-white">{initialsOf(user?.name)}</Text>
                        </View>
                    )}
                    <Text className="h3-bold text-dark-100 mt-4">{user?.name}</Text>
                    {isDemoMode && (
                        <Text className="small-bold text-primary mt-1 uppercase">Demo account</Text>
                    )}
                </View>

                <View className="bg-primary/5 rounded-2xl p-5">
                    <ProfileField label="Full Name" value={user?.name ?? '—'} icon={images.user} />
                    <ProfileField label="Email" value={user?.email ?? '—'} icon={images.envelope} />
                    <ProfileField label="Delivery address" value="Ahmedabad, Gujarat" icon={images.location} />
                    <ProfileField label="Member since" value={memberSince} icon={images.clock} />
                    <ProfileField label="Items in cart" value={String(getTotalItems())} icon={images.bag} />
                </View>

                <CustomButton
                    title="Log Out"
                    style="mt-8 bg-error/10 border border-error"
                    textStyle="!text-error"
                    onPress={handleLogout}
                    leftIcon={<Image source={images.logout} className="size-5 mr-2" style={{ width: 20, height: 20, marginRight: 8 }} resizeMode="contain" />}
                />
            </ScrollView>
        </SafeAreaView>
    )
}

export default Profile
