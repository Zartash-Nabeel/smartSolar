import React, {useCallback, useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import AppText, {Variant} from '../../core/AppText';
import {
  bannerImage,
  Colors,
  settingsIcon,
  hp,
  wp,
  dummyImage,
} from '../../config';
import AppWrapper from '../../core/AppWrapper';
import VectorIcons, {iconLibName} from '../../config/VectorIcons';
import Scrollable from '../../core/Scrollable';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {screenNames} from '../../navigators/screenNames';
import {dummyProducts, dummyServices} from '../../utilities/DummyData';
import ProductList from '../../components/ProductList';
import {ProductsAPI} from '../../services/apis/ProductsApi';
import {ServicesAPI} from '../../services/apis/ServicesApi';

const HomeScreen = () => {
  const navigation = useNavigation();
  const [servicesList, setServicesList] = useState([]);
  useFocusEffect(
    useCallback(() => {
      handleGetServices();
    }, []),
  );
  const renderServiceItem = ({item}) => (
    <TouchableOpacity
      onPress={() => navigation.navigate(screenNames.PRODUCTS_SCREEN)}
      style={styles.serviceItem}>
      <Image source={{uri: item.imageUrl}} style={styles.serviceImage} />
      <AppText
        variant={Variant.body}
        color={Colors.black}
        style={styles.serviceText}>
        {item?.name}
      </AppText>
    </TouchableOpacity>
  );
  const handleGetServices = async () => {
    const response = await ServicesAPI.getServices();
    setServicesList(response?.data);
  };
  return (
    <AppWrapper>
      <Scrollable
        containerStyle={styles.container}
        showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Image
              source={dummyImage}
              style={styles.profileImage}
              resizeMode="cover"
            />
            <AppText
              variant={Variant.mediumTitle}
              color={Colors.black}
              style={styles.boldText}>
              Hello, John Doe
            </AppText>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate(screenNames.SETTINGS_SCREEN)}>
            <Image source={settingsIcon} style={styles.settingsIcon} />
          </TouchableOpacity>
        </View>

        {/* Banner */}
        <Image source={bannerImage} style={styles.banner} />

        {/* Services Section */}
        <View style={styles.popularHeader}>
          <AppText
            variant={Variant.title}
            color={Colors.black}
            style={styles.boldText}>
            Services
          </AppText>
          <View style={styles.seeAll}>
            <AppText
              variant={Variant.mediumTitle}
              color={Colors.black}
              style={styles.boldText}>
              See All
            </AppText>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation.navigate(screenNames.SERVICES_SCREEN)}
              style={styles.arrowButton}>
              <VectorIcons
                name={iconLibName.AntDesign}
                iconName="arrowright"
                size={20}
                color={Colors.white}
              />
            </TouchableOpacity>
          </View>
        </View>
        <FlatList
          data={servicesList.length ? servicesList : []}
          keyExtractor={(item, index) =>
            item.id ? `Item ${index}` : `service_${index}`
          }
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.serviceList}
        />

        {/* Popular Items Header */}
        <View style={styles.popularHeader}>
          <AppText
            variant={Variant.title}
            color={Colors.black}
            style={styles.boldText}>
            Popular Item
          </AppText>
          <View style={styles.seeAll}>
            <AppText
              variant={Variant.mediumTitle}
              color={Colors.black}
              style={styles.boldText}>
              See All
            </AppText>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation.navigate(screenNames.PRODUCTS_SCREEN)}
              style={styles.arrowButton}>
              <VectorIcons
                name={iconLibName.AntDesign}
                iconName="arrowright"
                size={20}
                color={Colors.white}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Product List */}
        <ProductList products={dummyProducts} />
      </Scrollable>
    </AppWrapper>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    padding: hp(2),
    paddingBottom: hp(5),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp(1),
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: hp(1),
  },
  profileImage: {
    height: hp(6),
    width: hp(6),
    borderRadius: hp(3),
  },
  settingsIcon: {
    height: hp(3),
    width: hp(3),
    resizeMode: 'contain',
  },
  banner: {
    height: hp(18),
    width: wp(92),
    resizeMode: 'contain',
    marginVertical: hp(1),
  },
  popularHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2),
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: hp(1),
  },
  arrowButton: {
    padding: hp(1),
    borderRadius: hp(4),
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  serviceList: {
    gap: wp(2),
  },
  serviceItem: {
    width: wp(40),
    alignItems: 'center',
    backgroundColor: Colors.secondary,
    padding: hp(1),
    // paddingVertical: hp(0.4),
    marginBottom: hp(3),
    borderRadius: hp(1),
  },
  serviceImage: {
    height: hp(8),
    width: hp(8),
    resizeMode: 'cover',
    borderRadius: hp(1),
    marginBottom: hp(1),
  },
  serviceText: {
    textAlign: 'center',
  },
  boldText: {
    fontWeight: 'bold',
  },
});
