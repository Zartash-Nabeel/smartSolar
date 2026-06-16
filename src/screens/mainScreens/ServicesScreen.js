import React, { useCallback, useState } from 'react';
import {
    StyleSheet,
    View,
    Image,
    ScrollView,
    FlatList,
    TouchableOpacity,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import AppText, { Variant } from '../../core/AppText';
import AppWrapper from '../../core/AppWrapper';
import Scrollable from '../../core/Scrollable';
import VectorIcons, { iconLibName } from '../../config/VectorIcons';
import { Colors, shadow, hp, wp } from '../../config';
import { screenNames } from '../../navigators/screenNames';
import ProductsFilterModal from '../../components/ProductsFilterModal';
import { ServicesAPI } from '../../services/apis/ServicesApi';

const ServicesScreen = () => {
    const navigation = useNavigation();

    const [isFilterVisible, setIsFilterVisible] = useState(false);
    const [productsList, setProductsList] = useState([]);

    // New filters
    const [location, setLocation] = useState('');
    const [type, setType] = useState('');
    const [packageSize, setPackageSize] = useState('');

    const [locationList, setLocationList] = useState([]);
    const [typeList, setTypeList] = useState([]);
    const [packageSizeList, setPackageSizeList] = useState([]);

    useFocusEffect(
        useCallback(() => {
            handleGetServices();
            handleGetLocations();
            handleGetTypes();
            handleGetPackageSizes();
        }, [])
    );
    useFocusEffect(
        useCallback(() => {
            handleGetServices();
        }, [location, type, packageSize])
    );
    const handleGetServices = async () => {
        const response = await ServicesAPI.getServices(type, packageSize, location);
        setProductsList(response?.data);
    }
    const handleGetLocations = async () => {
        const response = await ServicesAPI.getServicesLocations();
        setLocationList(response?.data || []);
    };

    const handleGetTypes = async () => {
        const response = await ServicesAPI.getServicesTypes();
        console.log('response types seevricsesds', response?.data);

        setTypeList(response?.data || []);
    };

    const handleGetPackageSizes = async () => {
        const response = await ServicesAPI.getServicesPackages();
        setPackageSizeList(response?.data || []);
    };

    const renderProductItem = ({ item }) => (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate(screenNames.PRODUCT_DETAIL, { item, isService: true })}
            style={styles.productItem}
        >
            <View style={styles.productImageWrapper}>
                <Image source={{ uri: item?.imageUrl }} style={styles.productImage} />
            </View>
            <AppText variant={Variant.body} color={Colors.black}>
                {item?.name}
            </AppText>
            <AppText
                variant={Variant.mediumTitle}
                color={Colors.black}
                style={styles.boldText}
            >
                Rs {item?.price}
            </AppText>
        </TouchableOpacity>
    );

    const clearFilter = () => {
        console.log('clear filter');
        
        setLocation('');
        setType('');
        setPackageSize('');
        setIsFilterVisible(false);
    };

    return (
        <AppWrapper>
            <Scrollable containerStyle={styles.container} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.popularHeader}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <VectorIcons
                            name={iconLibName.Ionicons}
                            iconName="arrow-back"
                            size={wp(6)}
                            color={Colors.black}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setIsFilterVisible(true)} style={styles.filterButton}>
                        <VectorIcons
                            name={iconLibName.AntDesign}
                            iconName="filter"
                            size={wp(6)}
                            color={Colors.black}
                        />
                    </TouchableOpacity>
                </View>

                {/* Categories */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoryContainer}
                >
                    <TouchableOpacity activeOpacity={0.8} onPress={() => setType('')} style={styles.categoryItem}>
                        <AppText variant={Variant.bodyBold} color={Colors.black}>
                            See All
                        </AppText>
                    </TouchableOpacity>
                    {typeList?.map((item, index) => (
                        <TouchableOpacity activeOpacity={0.8} onPress={() => setType(item)} key={index} style={styles.categoryItem}>
                            <AppText variant={Variant.bodyBold} color={Colors.black}>
                                {item}
                            </AppText>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Products */}
                <FlatList
                    data={productsList}
                    renderItem={renderProductItem}
                    keyExtractor={(item, index) => index.toString()}
                    numColumns={2}
                    scrollEnabled={false}
                    contentContainerStyle={styles.productList}
                    columnWrapperStyle={{ justifyContent: 'space-between' }}
                />
            </Scrollable>

            {/* Filter Modal - to implement */}
            <ProductsFilterModal
                serviceFilter
                isVisible={isFilterVisible}
                onClose={() => setIsFilterVisible(false)}
                clearFilter={clearFilter}
                location={location}
                setLocation={setLocation}
                locationList={locationList}
                type={type}
                setType={setType}
                typeList={typeList}
                packageSize={packageSize}
                setPackageSize={setPackageSize}
                packageSizeList={packageSizeList}
            />
        </AppWrapper>
    );
};

export default ServicesScreen;

const styles = StyleSheet.create({
    container: {
        padding: hp(2),
        paddingBottom: hp(5),
    },
    popularHeader: {
        flexDirection: 'row',
        gap: hp(1),
        marginBottom: hp(2),
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    filterButton: {
        height: hp(4),
        width: hp(4),
        borderRadius: hp(2),
        backgroundColor: Colors.secondary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    categoryContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: hp(2),
        paddingHorizontal: hp(1),
    },
    categoryItem: {
        height: hp(4),
        borderRadius: hp(4),
        backgroundColor: Colors.secondary,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: hp(2),
        marginRight: hp(1),
    },
    productList: {
        paddingTop: hp(1),
    },
    productItem: {
        width: wp(44),
        marginBottom: hp(2),
        gap: hp(1),
    },
    productImageWrapper: {
        backgroundColor: Colors.white,
        borderRadius: hp(1),
        alignItems: 'center',
        justifyContent: 'center',
        padding: hp(1),
        ...shadow,
    },
    productImage: {
        height: hp(15),
        width: '100%',
        resizeMode: 'cover',
        borderRadius: hp(1),
    },
    boldText: {
        fontWeight: 'bold',
    },
});
