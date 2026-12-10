import {useMemo, useState} from "react";
import {ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {Redirect, router, useLocalSearchParams} from "expo-router";
import cn from "clsx";

import CartButton from "@/components/CartButton";
import CustomButton from "@/components/CustomButton";
import {images} from "@/constants";
import {getImageUrl, getMenuCustomizations, getMenuItem} from "@/lib/api";
import {notify} from "@/lib/notify";
import useAppwrite from "@/lib/useAppwrite";
import useAuthStore from "@/store/auth.store";
import {useCartStore} from "@/store/cart.store";
import {Customization, MenuItem} from "@/type";

const Stat = ({ label, value }: { label: string; value: string }) => (
    <View className="flex-1 items-center rounded-2xl bg-primary/5 py-3">
        <Text className="body-regular text-gray-200">{label}</Text>
        <Text className="paragraph-bold text-dark-100 mt-0.5">{value}</Text>
    </View>
);

const OptionGroup = ({ title, options, selected, onToggle }: {
    title: string;
    options: Customization[];
    selected: string[];
    onToggle: (id: string) => void;
}) => {
    if (!options.length) return null;

    return (
        <View className="mt-6">
            <Text className="base-bold text-dark-100 mb-3">{title}</Text>
            <View className="flex flex-row flex-wrap gap-2">
                {options.map((option) => {
                    const active = selected.includes(option.$id);
                    return (
                        <TouchableOpacity
                            key={option.$id}
                            onPress={() => onToggle(option.$id)}
                            className={cn('chip', active ? 'bg-primary border-primary' : 'bg-white border-gray-100/40')}
                            accessibilityRole="checkbox"
                            accessibilityState={{ checked: active }}
                        >
                            <Text className={cn('body-medium', active ? 'text-white' : 'text-dark-100')}>
                                {option.name}
                            </Text>
                            <Text className={cn('body-regular', active ? 'text-white' : 'text-gray-200')}>
                                +${option.price.toFixed(2)}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
};

export default function ProductScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { isAuthenticated } = useAuthStore();
    const { addItem } = useCartStore();

    const { data: item, loading } = useAppwrite<MenuItem, { id: string }>({ fn: getMenuItem, params: { id } });
    const { data: options } = useAppwrite<Customization[], { id: string }>({ fn: getMenuCustomizations, params: { id } });

    const [selected, setSelected] = useState<string[]>([]);
    const [quantity, setQuantity] = useState(1);

    const toppings = useMemo(() => (options ?? []).filter((o) => o.type === 'topping'), [options]);
    const sides = useMemo(() => (options ?? []).filter((o) => o.type !== 'topping'), [options]);
    const chosen = useMemo(() => (options ?? []).filter((o) => selected.includes(o.$id)), [options, selected]);

    if (!isAuthenticated) return <Redirect href="/sign-in" />;

    if (loading || !item) {
        return (
            <SafeAreaView className="flex-1 bg-white flex-center">
                {loading ? <ActivityIndicator color="#FE8C00" /> : <Text className="paragraph-medium">Item not found.</Text>}
            </SafeAreaView>
        );
    }

    const imageUrl = getImageUrl(item.image_url);
    const unitPrice = item.price + chosen.reduce((sum, c) => sum + c.price, 0);
    const total = unitPrice * quantity;

    const toggle = (optionId: string) =>
        setSelected((prev) => prev.includes(optionId) ? prev.filter((x) => x !== optionId) : [...prev, optionId]);

    const handleAdd = () => {
        const customizations = chosen.map((c) => ({ id: c.$id, name: c.name, price: c.price, type: c.type }));
        for (let i = 0; i < quantity; i++) {
            addItem({ id: item.$id, name: item.name, price: item.price, image_url: imageUrl, customizations });
        }
        notify('Added to cart', `${quantity} × ${item.name}`);
        router.back();
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <ScrollView contentContainerClassName="px-5 pb-40">
                <View className="flex-between flex-row w-full my-5">
                    <TouchableOpacity
                        onPress={() => (router.canGoBack() ? router.back() : router.replace('/search'))}
                        accessibilityLabel="Go back"
                    >
                        <Image source={images.arrowBack} className="size-5" style={{ width: 20, height: 20 }} resizeMode="contain" />
                    </TouchableOpacity>
                    <CartButton />
                </View>

                <View className="w-full h-64 rounded-3xl bg-primary/5 flex-center">
                    <Image source={{ uri: imageUrl }} className="size-60" resizeMode="contain" />
                </View>

                <View className="mt-6">
                    <Text className="small-bold uppercase text-primary">{item.type}</Text>
                    <Text className="h1-bold text-dark-100 mt-1">{item.name}</Text>
                    <View className="flex flex-row items-center gap-x-1 mt-2">
                        <Image source={images.star} className="size-4" style={{ width: 16, height: 16 }} resizeMode="contain" tintColor="#FE8C00" />
                        <Text className="paragraph-semibold text-dark-100">{item.rating}</Text>
                        <Text className="body-regular text-gray-200 ml-2">· Free delivery · 20–30 min</Text>
                    </View>
                    <Text className="h3-bold text-primary mt-3">${item.price.toFixed(2)}</Text>
                    <Text className="paragraph-medium text-gray-200 mt-3">{item.description}</Text>
                </View>

                <View className="flex flex-row gap-3 mt-5">
                    <Stat label="Calories" value={`${item.calories} kcal`} />
                    <Stat label="Protein" value={`${item.protein} g`} />
                </View>

                <OptionGroup title="Toppings" options={toppings} selected={selected} onToggle={toggle} />
                <OptionGroup title="Side options" options={sides} selected={selected} onToggle={toggle} />
            </ScrollView>

            <View className="absolute bottom-0 left-0 right-0 bg-white px-5 pt-4 pb-8 border-t border-gray-100/20 flex flex-row items-center gap-4">
                <View className="flex flex-row items-center gap-x-4">
                    <TouchableOpacity
                        onPress={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="size-9 rounded-lg bg-primary/10 flex-center"
                        accessibilityLabel="Decrease quantity"
                    >
                        <Image source={images.minus} className="size-3" style={{ width: 12, height: 12 }} resizeMode="contain" tintColor="#FF9C01" />
                    </TouchableOpacity>
                    <Text className="base-bold text-dark-100">{quantity}</Text>
                    <TouchableOpacity
                        onPress={() => setQuantity((q) => q + 1)}
                        className="size-9 rounded-lg bg-primary/10 flex-center"
                        accessibilityLabel="Increase quantity"
                    >
                        <Image source={images.plus} className="size-3" style={{ width: 12, height: 12 }} resizeMode="contain" tintColor="#FF9C01" />
                    </TouchableOpacity>
                </View>
                <View className="flex-1">
                    <CustomButton title={`Add to cart · $${total.toFixed(2)}`} onPress={handleAdd} />
                </View>
            </View>
        </SafeAreaView>
    );
}
