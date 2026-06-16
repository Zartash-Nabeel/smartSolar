import React, { useCallback } from 'react';
import {
    StyleSheet,
    View,
    Image,
    FlatList,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import AppText, { Variant } from '../../core/AppText';
import {
    Colors,
    product1,
    shadow,
    hp,
    wp,
} from '../../config';
import AppWrapper from '../../core/AppWrapper';
import VectorIcons, { iconLibName } from '../../config/VectorIcons';
import Scrollable from '../../core/Scrollable';
import { removeFromCart, updateCartQuantity, userProfile } from '../../redux/authSlice';
import AppButton from '../../core/AppButton';
import { OrderApi } from '../../services/apis/OrderApi';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

const CartScreen = () => {
    const dispatch = useDispatch();
    const cart = useSelector(state => state.auth.cart);
    const user_profile = useSelector(state => state.auth.userProfile);
    const navigation = useNavigation();
    console.log("cacacacac", cart);
    useFocusEffect(
        useCallback(() => {
            handleGetUser()
        }, [])
    )
    const handleGetUser = async () => {
        const response = await AuthenticationAPI.getUSerProfile();
        console.log("respose signup ", response?.data);
        dispatch(userProfile(response?.data))
    }

    const handleDelete = (id) => {
        console.log('id', id);
        dispatch(removeFromCart({ id }));
    };

    const handleQuantityChange = (id, type, currentQty) => {
        const newQty = type === 'increase' ? currentQty + 1 : Math.max(currentQty - 1, 1);
        dispatch(updateCartQuantity({ id, quantity: newQty }));
    };
    const handlePlaceOrder = async () => {
        // Split cart items into products and services
        const products = [];
        const services = [];
    
        cart.forEach(item => {
            const formattedItem = {
                quantity: Number(item.quantity) || 1,
            };
    
            if (item.isService) {
                formattedItem.service = item.id;
                services.push(formattedItem);
            } else {
                formattedItem.product = item.id;
                products.push(formattedItem);
            }
        });
    
        const data = {
            products,
            services,
            shippingAddress: {
                address: user_profile?.address?.street || "",
                city: user_profile?.address?.city || "",
                country: user_profile?.address?.country || "",
                postalCode: user_profile?.address?.zipCode || ""
            },
            paymentMethod: "credit_card"
        };
    
        try {
            const response = await OrderApi.placeOrder(data);
            console.log("Order placed successfully:", response.data);
    
            Alert.alert("Success", "Order placed successfully!", [
                {
                    text: "OK",
                    onPress: () => {
                        // Clear the cart
                        cart.forEach(item => {
                            dispatch(removeFromCart({ id: item.id }));
                        });
                        // Navigate back
                        navigation.goBack();
                    }
                }
            ]);
        } catch (error) {
            console.error("Order failed:", error);
            Alert.alert("Error", "Failed to place order. Please try again.");
        }
    };
    

    const renderProductItem = ({ item, index }) => (
        <View style={[styles.productItem, { borderBottomWidth: index === cart?.length - 1 ? 0 : 1 }]}>
            <View style={styles.productImageWrapper}>
                <Image source={{ uri: item?.imageUrl }} style={styles.productImage} />
            </View>

            <View style={styles.productInfo}>
                <View style={styles.productHeader}>
                    <AppText variant={Variant.body} color={Colors.black}>
                        {item?.name}
                    </AppText>
                    <TouchableOpacity
                        style={styles.trashButton}
                        onPress={() => handleDelete(item.id)}
                    >
                        <VectorIcons name={iconLibName.Ionicons} iconName="trash" size={hp(2)} color={Colors.red} />
                    </TouchableOpacity>
                </View>

                <View style={styles.priceRow}>
                    <AppText variant={Variant.mediumTitle} color={Colors.black} style={styles.priceText}>
                        {item.price}
                    </AppText>
                    <View style={styles.quantityControl}>
                        <TouchableOpacity onPress={() => handleQuantityChange(item.id, 'decrease', item.quantity)}>
                            <VectorIcons name={iconLibName.Ionicons} iconName="remove-circle-outline" size={wp(6)} color={Colors.black} />
                        </TouchableOpacity>
                        <View style={styles.quantityBox}>
                            <AppText variant={Variant.body} color={Colors.black} style={styles.boldText}>{item.quantity}</AppText>
                        </View>
                        <TouchableOpacity onPress={() => handleQuantityChange(item.id, 'increase', item.quantity)}>
                            <VectorIcons name={iconLibName.Ionicons} iconName="add-circle-outline" size={wp(6)} color={Colors.black} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );

    return (
        <AppWrapper>
            <Scrollable containerStyle={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <AppText variant={Variant.title} color={Colors.black} style={styles.title}>
                        Cart
                    </AppText>
                    <View style={styles.cartCountBox}>
                        <AppText variant={Variant.body} color={Colors.black}>{cart?.length || 0}</AppText>
                    </View>
                </View>

                <FlatList
                    data={cart}
                    keyExtractor={item => item.id}
                    renderItem={renderProductItem}
                    scrollEnabled={false}
                    contentContainerStyle={styles.productList}
                />

            </Scrollable>
            {cart?.length > 0 && <View style={styles.footer}>
                <AppButton style={{ width: wp(40) }} onPress={handlePlaceOrder} text="Place Order" />
            </View>}
        </AppWrapper>
    );
};

export default CartScreen;

const styles = StyleSheet.create({
    container: {
        padding: hp(2),
        paddingBottom: hp(5),
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: hp(1.5),
        marginTop: hp(4),
        marginBottom: hp(2),
    },
    title: {
        fontWeight: 'bold',
    },
    cartCountBox: {
        height: hp(4),
        width: hp(4),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.secondary,
        borderRadius: hp(2),
    },
    productItem: {
        flexDirection: 'row',
        gap: hp(1),
        width: wp(90),
        borderBottomWidth: 1,
        borderBottomColor: Colors.grayEB,
        paddingVertical: hp(2),
    },
    productImageWrapper: {
        padding: hp(1),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: hp(1),
        backgroundColor: Colors.white,
        ...shadow,
    },
    productImage: {
        height: hp(10),
        width: hp(10),
        resizeMode: 'cover',
        borderRadius: hp(1),
    },
    trashButton: {
        padding: hp(0.4),
        borderRadius: hp(4),
    },
    productInfo: {
        flex: 1,
        justifyContent: 'space-between',
    },
    productHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: hp(1),
        width: "90%"
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    priceText: {
        fontWeight: 'bold',
    },
    quantityControl: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: hp(0.4),
    },
    quantityBox: {
        height: hp(3),
        width: hp(3),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: hp(1),
    },
    boldText: {
        fontWeight: 'bold',
    },
    footer: {
        position: 'absolute',
        bottom: hp(2),
        width: '100%',
        alignItems: "flex-end",
        justifyContent: "flex-end",
        paddingHorizontal: hp(2),
    },
});
