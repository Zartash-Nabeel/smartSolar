import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { screenNames } from './screenNames'
import TabNavigator from './TabNavigator'
import * as ui from '../screens'

const Stack = createStackNavigator()

const MainNavigator = () => {
  return (
    <Stack.Navigator initialRouteName={screenNames.TAB_NAVIGATION} screenOptions={{ headerShown: false }}>
      <Stack.Screen name={screenNames.TAB_NAVIGATION} component={TabNavigator} />
      <Stack.Screen name={screenNames.HOME} component={ui.HomeScreen} />
      <Stack.Screen name={screenNames.SETTINGS_SCREEN} component={ui.SettingsScreen} />
      <Stack.Screen name={screenNames.TERMS_AND_CONDITIONS} component={ui.TermsAndConditions} />
      <Stack.Screen name={screenNames.ADDRESS_SCREEN} component={ui.AddressScreen} />
      <Stack.Screen name={screenNames.PRODUCT_DETAIL} component={ui.ProductDetail} />
      <Stack.Screen name={screenNames.PRODUCTS_SCREEN} component={ui.ProductsScreen} />
      <Stack.Screen name={screenNames.SERVICES_SCREEN} component={ui.ServicesScreen} />
      
    </Stack.Navigator>
  )
}

export default MainNavigator
