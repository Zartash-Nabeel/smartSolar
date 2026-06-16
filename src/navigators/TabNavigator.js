import { Image, StyleSheet, View } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { screenNames } from './screenNames';
import { Colors, hp, tabCart, tabHome, tabNotification, tabProfile, tabWishlist, wp } from '../config';
import * as ui from '../screens'
import { getIconTabBarIcon, isIOS } from '../utilities/helperFunctions';

const Tab = createBottomTabNavigator();

const TabNavigator = () => (
    <View style={{ flex: 1, backgroundColor: Colors.whiteF1 }}>
        <Tab.Navigator screenOptions={screenOptions} initialRouteName="Home">
            <Tab.Screen name={screenNames.HOME} component={ui.HomeScreen} />
            <Tab.Screen name={screenNames.WISHLIST} component={ui.Whishlist} />
            <Tab.Screen name={screenNames.CART} component={ui.CartScreen} />
            <Tab.Screen name={screenNames.NOTIFICATION} component={ui.Notifications} />
            <Tab.Screen name={screenNames.PROFILE} component={ui.ProfileScreen} />
        </Tab.Navigator>
    </View>
);
const screenOptions = ({ route }) => ({
    headerShown: false,
    tabBarStyle: styles.tabBarStyle,
    tabBarShowLabel: false,
    tabBarIcon: ({ focused, size }) =>
        getIconTabBarIcon(route.name, focused, size, styles.activeTabIndicator),
    lazy: true,
    unmountOnBlur: true,
    tabBarHideOnKeyboard: true,
});
export default TabNavigator;

const styles = StyleSheet.create({
    tabBarStyle: {
        backgroundColor: Colors.white,
        height: isIOS ? hp(7) : hp(9),
        paddingHorizontal: wp(3),
        paddingTop: hp(1.3)
    },
    imageStyle: {
        width: wp(6),
        height: wp(6),
        resizeMode: 'contain'
    },
    activeTabIndicator: {
        width: wp(4),
        height: hp(0.2),
        backgroundColor: Colors.primary,
        borderRadius: hp(1),
        marginTop: hp(0.7),
        alignSelf: 'center'
    }
});

