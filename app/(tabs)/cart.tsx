import {View, Text, FlatList, Image} from 'react-native'
import {SafeAreaView} from "react-native-safe-area-context";
import {router} from "expo-router";
import {cartLineKey, useCartStore} from "@/store/cart.store";
import {images} from "@/constants";
import {notify} from "@/lib/notify";
import {isDemoMode} from "@/lib/api";
import {PaymentInfoStripeProps} from "@/type";
import CustomHeader from "@/components/CustomHeader";
import cn from "clsx";
import CustomButton from "@/components/CustomButton";
import CartItem from "@/components/CartItem";

const PaymentInfoStripe = ({ label,  value,  labelStyle,  valueStyle, }: PaymentInfoStripeProps) => (
    <View className="flex-between flex-row my-1">
        <Text className={cn("paragraph-medium text-gray-200", labelStyle)}>
            {label}
        </Text>
        <Text className={cn("paragraph-bold text-dark-100", valueStyle)}>
            {value}
        </Text>
    </View>
);

const Cart = () => {
    const { items, getTotalItems, getTotalPrice, clearCart } = useCartStore();

    const totalItems = getTotalItems();
    const totalPrice = getTotalPrice();

    const placeOrder = () => {
        const total = (totalPrice + 5 - 0.5).toFixed(2);
        clearCart();
        notify(
            'Order placed!',
            isDemoMode
                ? `Your demo order of $${total} is on its way. (No payment is taken in demo mode.)`
                : `Your order of $${total} has been placed.`
        );
        router.replace('/');
    };

    return (
        <SafeAreaView className="bg-white h-full">
            <FlatList
                data={items}
                renderItem={({ item }) => <CartItem item={item} />}
                keyExtractor={(item) => cartLineKey(item.id, item.customizations)}
                contentContainerClassName="pb-40 px-5 pt-5"
                ListHeaderComponent={() => <CustomHeader title="Your Cart" />}
                ListEmptyComponent={() => (
                    <View className="flex-center mt-10 gap-3">
                        <Image source={images.emptyState} className="size-48" style={{ width: 192, height: 192 }} resizeMode="contain" />
                        <Text className="base-bold text-dark-100">Your cart is empty</Text>
                        <Text className="body-regular text-gray-200">Add something tasty from the menu.</Text>
                        <CustomButton title="Browse menu" style="mt-4" onPress={() => router.push('/search')} />
                    </View>
                )}
                ListFooterComponent={() => totalItems > 0 && (
                    <View className="gap-5">
                        <View className="mt-6 border border-gray-200 p-5 rounded-2xl">
                            <Text className="h3-bold text-dark-100 mb-5">
                                Payment Summary
                            </Text>

                            <PaymentInfoStripe
                                label={`Total Items (${totalItems})`}
                                value={`$${totalPrice.toFixed(2)}`}
                            />
                            <PaymentInfoStripe
                                label={`Delivery Fee`}
                                value={`$5.00`}
                            />
                            <PaymentInfoStripe
                                label={`Discount`}
                                value={`- $0.50`}
                                valueStyle="!text-success"
                            />
                            <View className="border-t border-gray-300 my-2" />
                            <PaymentInfoStripe
                                label={`Total`}
                                value={`$${(totalPrice + 5 - 0.5).toFixed(2)}`}
                                labelStyle="base-bold !text-dark-100"
                                valueStyle="base-bold !text-dark-100 !text-right"
                            />
                        </View>

                        <CustomButton title="Order Now" onPress={placeOrder} />
                    </View>
                )}
            />
        </SafeAreaView>
    )
}

export default Cart
