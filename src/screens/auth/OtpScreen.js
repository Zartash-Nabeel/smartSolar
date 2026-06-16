import { View, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { hp, wp, Colors, LoginBg, otpBg } from '../../config';
import AppText, { Variant } from '../../core/AppText';
import AppInputField from '../../core/AppInputField';
import AppButton from '../../core/AppButton';
import { FormProvider, useForm } from 'react-hook-form';
import FormField from '../../components/FormField';
import Scrollable from '../../core/Scrollable';
import OtpInput from '../../components/OtpInput';
import { useNavigation, useRoute } from '@react-navigation/native';
import { screenNames } from '../../navigators/screenNames';
import { AuthenticationAPI } from '../../services/apis/AuthenticationApi';
import { showToast, toastTypes } from '../../config/ToastConfig';

const OtpScreen = () => {
  const navigation = useNavigation()
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false)
  const [apiErrors, setApiErrors] = useState();
  const params = useRoute()?.params
  const email = params?.email
  console.log("params", params);

  const onSubmit = async () => {
    try {
      const newData = {
        email: email,
        otp: otp
      };
      console.log("new data ", newData);
      const response = await AuthenticationAPI.verifyOtp(newData);
      console.log("respose signup ", response);
      if (response?.data?.message == "OTP verified successfully") {
        navigation.navigate(screenNames.SIGN_IN, {
          email: email,
        });
      } else {
        showToast(response?.data?.message, "Error", toastTypes.error)
      }
    } catch (error) {
      showToast(error?.response?.data?.message, "Error", toastTypes.error)
    }

  };
  return (
    <View style={styles.container}>
      <ImageBackground source={otpBg} style={styles.backgroundImage}>
        <View style={{
          flex: 1, alignItems: "center",
          justifyContent: "center",
        }}>
          <AppText style={styles.title} variant={Variant.title} color={Colors.black}>Password Recovery</AppText>
          <AppText style={{ textAlign: "center", marginBottom: hp(2) }} variant={Variant.caption} color={Colors.greyText}>Enter 4-digits code we sent you{"\n"} on your email</AppText>

          <OtpInput apiErrors={apiErrors} setApiErrors={setApiErrors} setOtp={setOtp} />
        </View>
        <View style={{ paddingHorizontal: wp(4), alignItems: "center", justifyContent: "flex-end", marginVertical: hp(4), }}>
          <AppButton onPress={onSubmit} text={"Submit"} />
        </View>
      </ImageBackground>
    </View>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  backgroundImage: {
    width: wp(100),
    height: '100%',
    resizeMode: 'cover',

    flex: 1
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
    textAlign: "center"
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
  cancel: {
    marginTop: hp(1),
  }
});