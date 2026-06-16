// src/components/ProductList.js
import React, {useCallback, useState} from 'react';
import {
  FlatList,
  TouchableOpacity,
  View,
  Image,
  StyleSheet,
  ScrollView,
} from 'react-native';
// import AppText, { Variant } from '../../core/AppText';
import {Colors, hp, wp, shadow} from '../config';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {screenNames} from '../navigators/screenNames';
import AppText, {Variant} from '../core/AppText';
import {ProductsAPI} from '../services/apis/ProductsApi';

const ProductList = ({products}) => {
  const navigation = useNavigation();
  // const categories = ['To Pay', 'To Receive', 'To Review'];
  const [productsList, setProductsList] = useState([...products]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState([]);
  useFocusEffect(
    useCallback(() => {
      handleGetCategories();
    }, []),
  );
  useFocusEffect(
    useCallback(() => {
      handleGetproducts();
    }, [category]),
  );
  const handleGetproducts = async () => {
    const response = await ProductsAPI.getProductsList(category);
    setProductsList(response?.data);
    console.log('products ressponsesd', response?.data);
  };
  const handleGetCategories = async () => {
    const response = await ProductsAPI.getCategories();
    console.log('products categories onpreoducts screen', response?.data);
    setCategories(response?.data);
  };
  console.log('categories', category);

  const renderProductItem = ({item}) => (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.navigate(screenNames.PRODUCT_DETAIL, {item})}
      style={styles.productItem}>
      <View style={styles.productImageWrapper}>
        <Image source={{uri: item?.imageUrl}} style={styles.productImage} />
      </View>
      <AppText variant={Variant.body} color={Colors.black}>
        {item?.name}
      </AppText>
      <AppText
        variant={Variant.mediumTitle}
        color={Colors.black}
        style={styles.boldText}>
        Rs {item?.price}
      </AppText>
    </TouchableOpacity>
  );

  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryContainer}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setCategory('')}
          style={styles.categoryItem}>
          <AppText variant={Variant.bodyBold} color={Colors.black}>
            See All
          </AppText>
        </TouchableOpacity>
        {categories.map((item, index) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setCategory(item)}
            key={index}
            style={styles.categoryItem}>
            <AppText variant={Variant.bodyBold} color={Colors.black}>
              {item}
            </AppText>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <FlatList
        data={productsList}
        renderItem={renderProductItem}
        numColumns={2}
        scrollEnabled={false}
        // keyExtractor={(item) => item?.id?.toString()}
        keyExtractor={(item, index) =>
          item.id ? `Item ${index}` : `service_${index}`
        }
        contentContainerStyle={styles.productList}
        columnWrapperStyle={{justifyContent: 'space-between'}}
      />
    </View>
  );
};

export default ProductList;

const styles = StyleSheet.create({
  productList: {
    gap: hp(2),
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
  categoryItem: {
    height: hp(4),
    borderRadius: hp(4),
    backgroundColor: Colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: hp(2),
    marginRight: hp(1),
  },
  categoryContainer: {
    // flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(2),
    paddingHorizontal: hp(1),
  },
});
