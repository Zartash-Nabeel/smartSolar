import { StyleSheet } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import * as ui from '../screens'
import { screenNames } from './screenNames'

const Stack = createStackNavigator()

const AuthNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={screenNames.ON_BOARDING} component={ui.OnBoardScreen} />
      <Stack.Screen name={screenNames.SIGN_IN} component={ui.SignInScreen} />
      <Stack.Screen name={screenNames.SIGN_UP} component={ui.SignUpScreen} />
      <Stack.Screen name={screenNames.SPLASH} component={ui.SplashScreen} />
      <Stack.Screen name={screenNames.OTP} component={ui.OtpScreen} />
      <Stack.Screen name={screenNames.RESET_PASSWORD} component={ui.ResetPassword} />
      <Stack.Screen name={screenNames.FORGOT_PASSWORD} component={ui.ForgotPassword} />
    </Stack.Navigator>
  )
}

export default AuthNavigator

const styles = StyleSheet.create({})