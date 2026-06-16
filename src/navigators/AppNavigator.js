import React from 'react';
import {screenNames} from './screenNames';
import AuthNavigator from './AuthNavigator';
import {createStackNavigator} from '@react-navigation/stack';
import MainNavigator from './MainNavigator';
import {useSelector} from 'react-redux';
import * as ui from '../screens';

const Stack = createStackNavigator();

const AppNavigator = () => {
  const token = false;

  return (
    <Stack.Navigator
      initialRouteName={screenNames.SPLASH}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name={screenNames.SPLASH} component={ui.SplashScreen} />
      <Stack.Screen
        name={screenNames.ROOT_NAVIGATION}
        component={RootNavigation}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;

const RootNavigation = () => {
  const token = useSelector(state => state?.auth?.token);
  // const token = false
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {token ? (
        <Stack.Screen
          name={screenNames.MAIN_NAVIGATION}
          component={MainNavigator}
        />
      ) : (
        <Stack.Screen
          name={screenNames.AUTH_NAVIGATION}
          component={AuthNavigator}
        />
      )}
    </Stack.Navigator>
  );
};
