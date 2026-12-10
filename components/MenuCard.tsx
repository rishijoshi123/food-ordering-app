import {Text, TouchableOpacity, Image, Platform} from 'react-native'
import {router} from "expo-router";
import {MenuItem} from "@/type";
import {getImageUrl} from "@/lib/api";
import {useCartStore} from "@/store/cart.store";

const MenuCard = ({ item: { $id, image_url, name, price }}: { item: MenuItem}) => {
    const imageUrl = getImageUrl(image_url);
    const { addItem } = useCartStore();

    return (
        <TouchableOpacity
            className="menu-card"
            style={Platform.OS === 'android' ? { elevation: 10, shadowColor: '#878787'}: {}}
            onPress={() => router.push({ pathname: '/product/[id]', params: { id: $id } })}
            accessibilityLabel={`View ${name}`}
        >
            <Image source={{ uri: imageUrl }} className="size-32 absolute -top-10" resizeMode="contain" />
            <Text className="text-center base-bold text-dark-100 mb-2" numberOfLines={1}>{name}</Text>
            <Text className="body-regular text-gray-200 mb-4">From ${price}</Text>
            <TouchableOpacity onPress={() => addItem({ id: $id, name, price, image_url: imageUrl, customizations: []})}>
                <Text className="paragraph-bold text-primary">Add to Cart +</Text>
            </TouchableOpacity>
        </TouchableOpacity>
    )
}
export default MenuCard
