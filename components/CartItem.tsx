import { useCartStore } from "@/store/cart.store";
import { CartItemType } from "@/type";
import { Image, Text, TouchableOpacity, View } from "react-native";
import {images} from "@/constants";

const CartItem = ({ item }: { item: CartItemType }) => {
    const { increaseQty, decreaseQty, removeItem } = useCartStore();
    const unitPrice = item.price + (item.customizations ?? []).reduce((sum, c) => sum + c.price, 0);

    return (
        <View className="cart-item">
            <View className="flex flex-1 flex-row items-center gap-x-3">
                <View className="cart-item__image">
                    <Image
                        source={{ uri: item.image_url }}
                        className="size-4/5 rounded-lg"
                        resizeMode="contain"
                    />
                </View>

                <View className="flex-1">
                    <Text className="base-bold text-dark-100" numberOfLines={1}>{item.name}</Text>
                    {!!item.customizations?.length && (
                        <Text className="body-regular text-gray-200 mt-0.5" numberOfLines={2}>
                            + {item.customizations.map((c) => c.name).join(", ")}
                        </Text>
                    )}
                    <Text className="paragraph-bold text-primary mt-1">
                        ${unitPrice.toFixed(2)}
                    </Text>

                    <View className="flex flex-row items-center gap-x-4 mt-2">
                        <TouchableOpacity
                            onPress={() => decreaseQty(item.id, item.customizations!)}
                            className="cart-item__actions"
                        >
                            <Image
                                source={images.minus}
                                className="size-3"
                                style={{ width: 12, height: 12 }}
                                resizeMode="contain"
                                tintColor={"#FF9C01"}
                            />
                        </TouchableOpacity>

                        <Text className="base-bold text-dark-100">{item.quantity}</Text>

                        <TouchableOpacity
                            onPress={() => increaseQty(item.id, item.customizations!)}
                            className="cart-item__actions"
                        >
                            <Image
                                source={images.plus}
                                className="size-3"
                                style={{ width: 12, height: 12 }}
                                resizeMode="contain"
                                tintColor={"#FF9C01"}
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <TouchableOpacity
                onPress={() => removeItem(item.id, item.customizations!)}
                className="flex-center"
            >
                <Image source={images.trash} className="size-5" style={{ width: 20, height: 20 }} resizeMode="contain" />
            </TouchableOpacity>
        </View>
    );
};

export default CartItem;
