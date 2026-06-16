import { View, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { hp, wp, Colors, LoginBg } from '../../config';
import AppText, { Variant } from '../../core/AppText';
import AppInputField from '../../core/AppInputField';
import AppButton from '../../core/AppButton';
import { FormProvider, useForm } from 'react-hook-form';
import FormField from '../../components/FormField';
import Scrollable from '../../core/Scrollable';
import { AuthenticationAPI } from '../../services/apis/AuthenticationApi';
import { screenNames } from '../../navigators/screenNames';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { login } from '../../redux/authSlice';
import { showToast, toastTypes } from '../../config/ToastConfig';

const SignInScreen = () => {
  const dispatch = useDispatch()
  const navigation = useNavigation()
  const formMethods = useForm({
    defaultValues: {
      email: "",
      password: "",
    }
  })
  const [isLoading, setIsLoading] = useState(false)
  const { control, handleSubmit, setValue, formState: { errors } } = formMethods
  const onSubmit = async (data) => {
    try {
      setIsLoading(true)
      const { email, password } = data;
      // return
      const newData = {
        email,
        password
      };
      console.log("new data ", newData);
      const response = await AuthenticationAPI.signIn(newData);
      setIsLoading(false)
      console.log("respose signip ", response?.data);
      // return
      if (response?.data?.success == true) {
        navigation.navigate(screenNames.MAIN_NAVIGATION, {
          email: email,
        });
      } else if (response?.data?.message == "User not verified. OTP sent.") {
        navigation.navigate(screenNames.OTP, {
          email: email,
        });
      } else if (response?.data?.token) {
        dispatch(login(response?.data))
      } else {
        showToast(response?.data?.message, "Error", toastTypes.error)
      }
    } catch (error) {
      showToast(error?.response?.data?.message, "Error", toastTypes.error)
      setIsLoading(false)
    }

  };

  return (
    <View style={styles.container}>
      <Scrollable hasInput containerStyle={{ flexGrow: 1 }}>
        <ImageBackground source={LoginBg} style={styles.backgroundImage}>
          <FormProvider {...formMethods}>
            <View style={styles.formContainer}>
              <AppText style={styles.title} variant={Variant.title} color={Colors.black}>Login</AppText>
              <AppText style={styles.description} variant={Variant.body} color={Colors.black}>Good to see you back!</AppText>
              <FormField placeholder='Email' name="email" type="input" rules={{ required: "Email is required" }} />
              <FormField placeholder='Password' name="password" type="passwordInput" rules={{ required: "Password is required" }} />
            </View>
            <View style={styles.footer}>
              <AppButton disabled={isLoading} isLoading={isLoading} text="Login" onPress={handleSubmit(onSubmit)} />
              {/* <TouchableOpacity>
                <AppText style={styles.cancel} variant={Variant.body} color={Colors.black}>Cancel</AppText>
              </TouchableOpacity> */}
            </View>
          </FormProvider>
        </ImageBackground>
      </Scrollable>

    </View>
  );
};

export default SignInScreen;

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
  cancel: {
    marginTop: hp(1),
  }
});