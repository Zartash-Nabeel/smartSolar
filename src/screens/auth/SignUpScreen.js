import { View, Image, StyleSheet } from 'react-native';
import React, { useRef, useState } from 'react';
import { getFontSize, hp, singupBg, wp, Colors } from '../../config';
import AppText, { Variant } from '../../core/AppText';
import AppButton from '../../core/AppButton';
import { FormProvider, useForm } from 'react-hook-form';
import FormField from '../../components/FormField';
import Scrollable from '../../core/Scrollable';
import { useNavigation } from '@react-navigation/native';
import { screenNames } from '../../navigators/screenNames';
import { AuthenticationAPI } from '../../services/apis/AuthenticationApi';
import RbSheetComponet from '../../components/RbSheetComponet';
import CountrySelectionSheet from '../../components/CountrySelectionSheet';
import { countryCodes } from '../../utilities/DummyData';
import { showToast, toastTypes } from '../../config/ToastConfig';

const SignUpScreen = () => {
  const navigation = useNavigation();
  const [countryCodeData, setCountryCodeData] = useState(countryCodes);
  const [country, setCountry] = useState({
    id: 222,
    code: 'US',
    name: 'United States',
    callingCode: '+1',
    flag: '🇺🇸'
  });
  const countryCodeSheetRef = useRef();
  const [isLoading, setIsLoading] = useState(false);

  const formMethods = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      password: '',
      userType: 'normal'
    }
  });
  const { handleSubmit } = formMethods;

  const handleSearch = (text) => {
    const filteredData = countryCodes.filter((item) =>
      item.name.toLowerCase().includes(text.toLowerCase())
    );
    setCountryCodeData(filteredData);
  };

  const handleSelectCountry = (item) => {
    setCountry(item);
    countryCodeSheetRef?.current?.close();
  };

  const onSubmit = async (data) => {
    try {
      const {
        firstName,
        lastName,
        email,
        phone,
        address,
        city,
        password,
        userType
      } = data;

      const mobileNo = phone?.phone?.trim();

      if (!mobileNo) {
        showToast(phone?.mobileNo ? "Invalid mobile number" : "Mobile number is required", "Error", toastTypes.error);
        //showToast("Mobile number is required", "Error", toastTypes.error);
        return;
      }

      const newData = {
        firstName,
        lastName,
        email,
        mobileNo,
        address: {
          street: address,
          city,
          country: country?.name
        },
        password,
        userType
      };

      setIsLoading(true);
      const response = await AuthenticationAPI.signUp(newData);
      setIsLoading(false);

      if (response?.data?.success) {
        navigation.navigate(screenNames.OTP, { email });
      } else {
        showToast(response?.data?.message || "Signup failed", "Error", toastTypes.error);
      }
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Something went wrong. Please try again.";
      showToast(message, "Error", toastTypes.error);
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Scrollable hasInput containerStyle={{ flexGrow: 1 }}>
        <FormProvider {...formMethods}>
          <Image source={singupBg} style={styles.backgroundImage} />
          <View style={styles.formContainer}>
            <AppText style={styles.title} variant={Variant.title} color={Colors.black}>
              Create {'\n'}Account
            </AppText>
            <FormField placeholder="First Name" name="firstName" type="input" rules={{ required: "First Name is required" }} />
            <FormField placeholder="Last Name" name="lastName" type="input" />
            <FormField
              placeholder="Email"
              name="email"
              type="input"
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address"
                }
              }}
            />
            <FormField
              placeholder="Phone Number"
              name="phone"
              type="phoneInput"
              rules={{ required: "Phone Number is required" }}
            />
            <FormField
              placeholder="Address"
              name="address"
              type="input"
              rules={{ required: "Address is required" }}
            />
            <FormField
              placeholder="City"
              name="city"
              type="input"
              rules={{ required: "City is required" }}
            />
            <FormField
              placeholder="Password"
              name="password"
              type="passwordInput"
              rules={{
                required: "Password is required",
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  message: "Password must include uppercase, lowercase, number, special character, and be at least 8 characters long."
                }
              }}
            />
          </View>
          <View style={styles.footer}>
            <AppButton isLoading={isLoading} text="Done" onPress={handleSubmit(onSubmit)} />
          </View>
        </FormProvider>
      </Scrollable>
      <RbSheetComponet
        ref={countryCodeSheetRef}
        height={hp(89)}
        bgColor={Colors.white}
      >
        <View style={styles.sheetContainer}>
          <CountrySelectionSheet
            data={countryCodeData}
            handlePressItem={handleSelectCountry}
            handleSearch={handleSearch}
            onClose={() => countryCodeSheetRef?.current?.close()}
          />
        </View>
      </RbSheetComponet>
    </View>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  backgroundImage: {
    width: wp(100),
    height: hp(38),
    resizeMode: 'cover',
    position: 'absolute',
    top: 0
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: hp(2),
    marginTop: hp(15)
  },
  title: {
    marginBottom: hp(2),
    fontWeight: 'bold'
  },
  footer: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: wp(90),
    marginBottom: hp(6),
    alignSelf: 'center'
  },
  sheetContainer: {
    flex: 1,
    backgroundColor: Colors.white
  },
  errorText: {
    color: Colors.red,
    fontSize: getFontSize(12),
    marginTop: hp(0.5)
  },
  radioGroupContainer: {
    flexDirection: 'row',
    gap: wp(8),
    alignItems: 'center',
    marginVertical: hp(2)
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  radioButtonSelected: {
    backgroundColor: Colors.lightGray,
    borderColor: Colors.primary
  },
  innerRadio: {
    backgroundColor: Colors.primary,
    height: hp(1),
    width: hp(1),
    borderRadius: hp(1)
  }
});
