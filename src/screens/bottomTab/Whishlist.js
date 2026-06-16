import React from 'react';
import {
  StyleSheet,
  View,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import AppText, { Variant } from '../../core/AppText';
import {
  addCartIcon,
  Colors,
  hp,
  shadow,
  wp,
} from '../../config';
import AppWrapper from '../../core/AppWrapper';
import VectorIcons, { iconLibName } from '../../config/VectorIcons';
import Scrollable from '../../core/Scrollable';
import { addToCart, removeFromWishlist } from '../../redux/authSlice';

const Whishlist = () => {
  const dispatch = useDispatch();
  const wishlist = useSelector(state => state.auth.wishlist);

  const handleDelete = (id) => {
    dispatch(removeFromWishlist({ id }));
  };

  const handleAddToCart = (item) => {
    dispatch(addToCart({ ...item, quantity: 1 }));
  };

  const renderProductItem = ({ item }) => (
    <View style={styles.productItem}>
      <View style={styles.itemContent}>
        <View style={styles.imageWrapper}>
          <Image source={item.image} style={styles.productImage} />
          <TouchableOpacity
            style={styles.trashButton}
            onPress={() => handleDelete(item.id)}
          >
            <VectorIcons
              name={iconLibName.Ionicons}
              iconName="trash"
              size={hp(2)}
              color={Colors.red}
            />
          </TouchableOpacity>
        </View>
        <View style={{width: wp(55)}}>
          <AppText variant={Variant.body} color={Colors.black}>
            {item.title}
          </AppText>
          <AppText
            variant={Variant.mediumTitle}
            color={Colors.black}
            style={styles.priceText}
          >
            {item.price}
          </AppText>
        </View>
      </View>
      <TouchableOpacity onPress={() => handleAddToCart(item)}>
        <Image source={addCartIcon} style={styles.cartIcon} />
      </TouchableOpacity>
    </View>
  );

  return (
    <AppWrapper>
      <Scrollable
        containerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <AppText style={styles.title} variant={Variant.title} color={Colors.black}>
          Whishlist
        </AppText>
        <FlatList
        
          data={wishlist}
          keyExtractor={(item, index) => (item?.id ? item.id.toString() : index.toString())}
          renderItem={renderProductItem}
          scrollEnabled={false}
          contentContainerStyle={styles.productList}
          ListEmptyComponent={
            <AppText variant={Variant.body} color={Colors.grey}>
              Your wishlist is empty.
            </AppText>
          }
        />
      </Scrollable>
    </AppWrapper>
  );
};

export default Whishlist;

const styles = StyleSheet.create({
  container: {
    padding: hp(2),
    paddingBottom: hp(5),
  },
  title: {
    marginTop: hp(4),
    marginBottom: hp(2),
    fontWeight: 'bold',
  },
  productList: {
    gap: hp(2),
  },
  productItem: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: Colors.grayEB,
    paddingVertical: hp(2),
  },
  itemContent: {
    flexDirection: 'row',
    gap: hp(1),
    width: wp(60),
  },
  imageWrapper: {
    padding: hp(1),
    borderRadius: hp(1),
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
    position: 'relative',
  },
  productImage: {
    height: hp(7),
    width: hp(7),
    resizeMode: 'contain',
  },
  trashButton: {
    position: 'absolute',
    bottom: hp(1),
    left: hp(1),
    padding: hp(0.4),
    backgroundColor: Colors.white,
    borderRadius: hp(4),
    ...shadow,
  },
  cartIcon: {
    height: hp(3),
    width: hp(5),
    resizeMode: 'contain',
  },
  priceText: {
    fontWeight: 'bold',
  },
});
