import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import { Colors, hp, tabWishlist, wp } from '../../config';
import AppText, { Variant } from '../../core/AppText';
import Scrollable from '../../core/Scrollable';
import { ServicesTypes } from '../../utilities/DummyData';
import DropdownComponent from '../../components/DropdownComponent';
import AppButton from '../../core/AppButton';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useRoute } from '@react-navigation/native';
import VectorIcons, { iconLibName } from '../../config/VectorIcons';
import { addToCart, addToWishlist } from '../../redux/authSlice';
import AppWrapper from '../../core/AppWrapper';

const DeliveryOption = ({ title, duration, price, selected, onPress, disabled }) => (
    <TouchableOpacity disabled={disabled} onPress={onPress}>
        <View style={[
            styles.deliveryContainer,
            selected && { borderColor: Colors.primary, backgroundColor: Colors.secondary },
        ]}>
            <View style={styles.deliveryInfo}>
                <AppText style={styles.deliveryLabel} color={Colors.black} variant={Variant.body}>
                    {title}
                </AppText>
                {duration &&
                    <View style={[styles.dayContainer, { backgroundColor: selected ? Colors.white : Colors.secondary }]}>
                        <AppText color={Colors.black} variant={Variant.body}>
                            {duration}
                        </AppText>
                    </View>
                }
            </View>
            <AppText color={Colors.black} variant={Variant.smallTitle}>
                {price}
            </AppText>
        </View>
    </TouchableOpacity>
);

const ProductDetail = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const route = useRoute();
    const { item, isService } = route.params || {};
    const cartItems = useSelector(state => state.auth.cart);
    const wishlistItems = useSelector(state => state.auth.wishlist);
    const [selectedDelivery, setSelectedDelivery] = useState('Standard');
    const [deliveryPrice, setDeliveryPrice] = useState(300); // default Rs 300
    console.log('item', item);

    const handleDeliveryChange = (option) => {
        setSelectedDelivery(option);
        if (option === 'Standard') {
            setDeliveryPrice(300);
        } else if (option === 'Express') {
            setDeliveryPrice(1200);
        }
    };

    const getTotalPrice = () => {
        const basePrice = Number(parseInt(item?.price));
        console.log('basePrice', basePrice);

        return basePrice + deliveryPrice;
    };
    const handleAddToCart = () => {
        const productData = {
            id: item?._id || item?.id,
            name: item?.name,
            price: item?.price,
            imageUrl: item?.imageUrl,
            description: item?.description,
            quantity: 1,
            isService: isService ? true : false
        };

        dispatch(addToCart(productData));
        Alert.alert("Success", "Product added to cart!");
    };

    const handleAddToWishlist = () => {
        const productData = {
            id: item?.id,
            title: item?.title,
            price: item?.price,
            image: item?.image,
            description: item?.description,
            quantity: 1,
            isService: isService
        };

        dispatch(addToWishlist(productData));
        Alert.alert("Success", "Product added to Whishlist!");
    };

    return (
        <AppWrapper>

            <View style={styles.container}>
                <Scrollable containerStyle={styles.scrollableContainer}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <VectorIcons name={iconLibName.Ionicons} iconName="arrow-back" size={wp(6)} color={Colors.black} />
                    </TouchableOpacity>
                    <Image source={{ uri: item?.imageUrl }} style={styles.productImage} />

                    <AppText color={Colors.black} variant={Variant.subtitle}>
                        {item?.price ? `Rs ${item?.price}` : 'N/A'}
                    </AppText>

                    <AppText style={styles.marginTop1} color={Colors.black} variant={Variant.mediumTitle}>
                        {item?.name || 'Product Title'}
                    </AppText>

                    <AppText style={styles.marginTop1} color={Colors.black} variant={Variant.body}>
                        {item?.description || 'No description provided for this product.'}
                    </AppText>

                    {!isService && <View>
                        <AppText style={styles.marginTop2} color={Colors.black} variant={Variant.subtitle}>Delivery</AppText>

                        <DeliveryOption
                            title="Standard"
                            duration="5-7 days"
                            price="Rs 300"
                            selected={selectedDelivery === 'Standard'}
                            onPress={() => handleDeliveryChange('Standard')}
                        />
                        <DeliveryOption
                            title="Express"
                            duration="2-3 days"
                            price="Rs 1,200"
                            selected={selectedDelivery === 'Express'}
                            onPress={() => handleDeliveryChange('Express')}
                        />

                    </View>}

                    <AppText style={styles.marginTop2} color={Colors.black} variant={Variant.subtitle}>Total</AppText>
                    <DeliveryOption disabled title="Total Price" price={`Rs ${getTotalPrice()}`} />

                </Scrollable>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity onPress={handleAddToWishlist} style={styles.whislistButton}>
                        {wishlistItems?.length > 0 && <View style={{ height: hp(2), width: hp(2), borderRadius: hp(3), backgroundColor: Colors.primary, position: "absolute", top: -5, right: -10, alignItems: 'center', justifyContent: 'center' }}>
                            <AppText color={Colors.white} variant={Variant.caption}>{wishlistItems.length}</AppText>
                        </View>}
                        <Image source={tabWishlist} style={styles.whislistIcon} />
                    </TouchableOpacity>
                    <View style={styles.buttonRow}>
                        <AppButton onPress={handleAddToCart} text={`Add to Cart  ( ${cartItems?.length? cartItems?.length : 0} )`} style={styles.button} bgColor={Colors.black} />
                        <AppButton
                style={styles.button}
                text="Go to Cart"
                onPress={() => {
                    handleAddToCart(); // 1. Add item to cart
                    navigation.navigate('tab_navigator', {
                    screen: 'Cart',   // 2. Navigate to Cart tab
                    });
                }}
                />
                    </View>
                </View>
            </View>
        </AppWrapper>
    );
};

export default ProductDetail;



const styles = StyleSheet.create({
    container: {
        paddingHorizontal: wp(4),
        flex: 1,
        backgroundColor: '#fff',
        // marginTop: hp(4),
        paddingBottom: hp(2),
    },
    scrollableContainer: {
        flexGrow: 1,
        paddingVertical: hp(2),

    },
    productImage: {
        height: hp(34),
        width: wp(90),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: hp(1),
        resizeMode: 'cover',
        marginVertical: hp(2),
    },
    marginTop1: {
        marginTop: hp(1),
    },
    marginTop2: {
        marginTop: hp(2),
    },
    dayContainer: {
        paddingHorizontal: hp(1.2),
        paddingVertical: hp(0.6),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: hp(1),
        backgroundColor: Colors.secondary,
    },
    deliveryContainer: {
        marginTop: hp(1),
        marginBottom: hp(1),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: hp(5.6),
        paddingHorizontal: hp(2),
        borderWidth: 1,
        borderColor: Colors.gray40,
        borderRadius: hp(1),
    },
    deliveryInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: hp(1),
    },
    deliveryLabel: {
        width: wp(18),
    },
    whislistButton: {
        height: hp(5.5),
        width: hp(5.5),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.secondary,
        borderRadius: hp(1),
    },
    whislistIcon: {
        height: hp(2.5),
        width: hp(2.5),
        resizeMode: 'contain',
    },
    buttonContainer: {
        flexDirection: 'row',
        alignSelf: 'flex-end',
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: hp(2),
        flex: 1,
        maxHeight: hp(8),
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%',
    },
    button: {
        width: '49%',
    },
});
