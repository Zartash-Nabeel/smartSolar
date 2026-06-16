import React from 'react';
import { StyleSheet, StatusBar, SafeAreaView, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigators/AppNavigator';
import { navigationRef } from './src/navigators/navigationRef';
import Toast from 'react-native-toast-message';
import toastConfig from './src/config/ToastConfig';
import { Provider } from 'react-redux';
import { store, persistor } from './src/redux/store'; // ✅ add persistor
import { PersistGate } from 'redux-persist/integration/react'; // ✅ add PersistGate

const App = () => {
  return (
    <View style={styles.container}>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}> {/* ✅ THIS IS MISSING */}
          <NavigationContainer ref={navigationRef}>
            <AppNavigator />
            <Toast config={toastConfig} />
          </NavigationContainer>
        </PersistGate>
      </Provider>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
