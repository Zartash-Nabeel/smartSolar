import { View, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useRef, useState } from 'react';
import { hp, wp, Colors, LoginBg } from '../../config';
import AppText, { Variant } from '../../core/AppText';
import AppInputField from '../../core/AppInputField';
import AppButton from '../../core/AppButton';

const ForgotPassword = () => {

  return (
    <View style={styles.container}>
      <ImageBackground source={LoginBg} style={styles.backgroundImage}>
        <View style={styles.formContainer}>
          <AppText style={styles.title} variant={Variant.title} color={Colors.black}>Forgot Password </AppText>
          <AppText style={styles.description} variant={Variant.body} color={Colors.black}>Enter your email</AppText>
          <AppInputField placeholder='Email' style={styles.inputField} />
        </View>
        <View style={styles.footer}>
          <AppButton text="Next" onPress={() => { }} />
          <TouchableOpacity>
            <AppText style={styles.cancel} variant={Variant.body} color={Colors.black}>Cancel</AppText>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    width: wp(100),
    height: '100%',
    resizeMode: 'cover',
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: hp(2),
    marginTop: hp(15),
  },
  title: {
    marginBottom: hp(2),
    fontWeight: 'bold',
  },
  description: {
    marginBottom: hp(1.5),
  },
  inputField: {
    marginBottom: hp(1),
  },
  footer: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: wp(90),
    marginBottom: hp(6),
    alignSelf: 'center',
  },
  sheetContainer: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  cancel: {
    marginTop: hp(1),
  }
});