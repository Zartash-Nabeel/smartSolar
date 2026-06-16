import React, { useCallback, useState } from 'react';
import {
  StyleSheet,
  View,
  Image,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Modal,
  Touchable,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

import AppText, { Variant } from '../../core/AppText';
import AppWrapper from '../../core/AppWrapper';
import AppInputField from '../../core/AppInputField';
import Scrollable from '../../core/Scrollable';
import VectorIcons, { iconLibName } from '../../config/VectorIcons';

import { Colors, shadow, hp, wp } from '../../config';
import { dummyProducts } from '../../utilities/DummyData';
import { screenNames } from '../../navigators/screenNames';
import DropdownComponent from '../../components/DropdownComponent';
import { ProductsAPI } from '../../services/apis/ProductsApi';
import ProductsFilterModal from '../../components/ProductsFilterModal';

const categories = ['To Pay', 'To Receive', 'To Review'];

const ProductsScreen = () => {
  const navigation = useNavigation();

  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [brand, setBrand] = useState('');
  const [brandList, setBrandList] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(dummyProducts);
  const [productsList, setProductsList] = useState([]);
  const [category, setCategory] = useState([]);
  const [categories, setCategories] = useState([]);

  useFocusEffect(
    useCallback(() => {
      handleGetproducts();
      handleGetBrands();
      handleGetCategories();
    }, [])
  )
  useFocusEffect(
    useCallback(() => {
      handleGetproducts();
    }, [category, brand, minPrice, maxPrice])
  )
  const handleGetproducts = async () => {
    const response = await ProductsAPI.getProductsList(category, brand, minPrice, maxPrice)
    setProductsList(response?.data)
    // console.log("products ressponsesd onpreoducts screen", response?.data);
  }
  const handleGetCategories = async () => {
    const response = await ProductsAPI.getCategories()
    console.log("products categories onpreoducts screen", response?.data);
    setCategories(response?.data)
  }
  const handleGetBrands = async () => {
    const response = await ProductsAPI.getBrands()
    console.log("products categories onpreoducts screen", response?.data);
    setBrandList(response?.data)
  }
  const renderProductItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.navigate(screenNames.PRODUCT_DETAIL, { item })}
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
    setCategory('');
    setBrand('');
    setMinPrice('');
    setMaxPrice('');
    setIsFilterVisible(false);
  };

  return (
    <AppWrapper>
      <Scrollable containerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header with Back and Filter */}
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
          <TouchableOpacity activeOpacity={0.8} onPress={() => setCategory("")} style={styles.categoryItem}>
            <AppText variant={Variant.bodyBold} color={Colors.black}>
              See All
            </AppText>
          </TouchableOpacity>
          {categories.map((item, index) => (
            <TouchableOpacity activeOpacity={0.8} onPress={() => setCategory(item)} key={index} style={styles.categoryItem}>
              <AppText variant={Variant.bodyBold} color={Colors.black}>
                {item}
              </AppText>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Product List */}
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

      {/* Filter Modal */}
      <ProductsFilterModal
        isVisible={isFilterVisible}
        onClose={() => setIsFilterVisible(false)}
        brand={brand}
        setBrand={setBrand}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        clearFilter={clearFilter}
        brandList={brandList}
      />

    </AppWrapper>
  );
};

export default ProductsScreen;

const styles = StyleSheet.create({
  container: {
    padding: hp(2),
    paddingBottom: hp(5),
  },
  popularHeader: {
    flexDirection: 'row',
    gap: hp(1),
    marginBottom: hp(2),
    // marginTop: hp(4),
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
    resizeMode: 'contain',
  },
  boldText: {
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '90%',
    backgroundColor: Colors.white,
    padding: hp(2),
    borderRadius: hp(1),
  },
  input: {
    marginVertical: hp(1),
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(2),
  },
  applyButton: {
    backgroundColor: Colors.primary,
    paddingVertical: hp(1),
    paddingHorizontal: hp(3),
    borderRadius: hp(1),
  },
  clearButton: {
    backgroundColor: 'red',
    paddingVertical: hp(1),
    paddingHorizontal: hp(3),
    borderRadius: hp(1),
  },
});
