import React, { useCallback, useState } from 'react';
import {
  StyleSheet,
  View,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import AppText, { Variant } from '../../core/AppText';
import {
  addCartIcon,
  Colors,
  hp,
  product1,
  product2,
  product3,
  shadow,
  wp,
} from '../../config';
import AppWrapper from '../../core/AppWrapper';
import Scrollable from '../../core/Scrollable';
import { FormProvider, useForm } from 'react-hook-form';
import FormField from '../../components/FormField';
import AppButton from '../../core/AppButton';
import { useDispatch, useSelector } from 'react-redux';
import { AuthenticationAPI } from '../../services/apis/AuthenticationApi';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { userProfile } from '../../redux/authSlice';

const initialProducts = [
  {
    id: '1',
    title: 'Smart Inverter 3000W',
    price: 'Rs 15,000',
    image: product1,
  },
  {
    id: '2',
    title: 'Solar Panel Kit 5KW',
    price: 'Rs 45,000',
    image: product2 || product1,
  },
  {
    id: '3',
    title: 'Battery Pack 10AH',
    price: 'Rs 25,000',
    image: product3 || product1,
  },
];

const ProfileScreen = () => {
  const user_pofile = useSelector(state => state?.auth?.userProfile)
  console.log("user    dd d d ", user_pofile?.address?.street);
  const dispatch = useDispatch();
  const navigation = useNavigation()
  const [isLoading, setIsLoading] = useState(false)
  const formMethods = useForm({
    defaultValues: {
      email: user_pofile?.email,
      address: user_pofile?.address?.street,
      town: user_pofile?.address?.city,
      postcode: user_pofile?.address?.zipCode,
    }
  })
  useFocusEffect(
    useCallback(() => {
      handleGetUser()
    }, [])
  )
  const handleGetUser = async () => {
    const response = await AuthenticationAPI.getUSerProfile();
    console.log("respose signup ", response?.data);
    dispatch(userProfile(response?.data))
  }

  const { control, handleSubmit, setValue, formState: { errors } } = formMethods
  const onSubmit = async (data) => {
    try {
      setIsLoading(true)
      const { email, address, town, postcode } = data;
      // return
      const newData = {
        email,
        address: {
          street: address,
          city: town,
          zipCode: postcode
        }
      };
      console.log("new data ", newData);
      const response = await AuthenticationAPI.updateUser(newData);
      setIsLoading(false)
      console.log("respose signipasdsada ", response?.status);
      // return
      handleGetUser()
    } catch (error) {
      showToast(error?.response?.data?.message, "Error", toastTypes.error)
      setIsLoading(false)
    }

  };


  return (
    <AppWrapper>
      <Scrollable
        containerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <AppText style={styles.title} variant={Variant.title} color={Colors.black}>
          Edit Profile
        </AppText>
        <AppText style={styles.body} color={Colors.black}>
          your profile
        </AppText>
        <FormProvider {...formMethods}>
          <View style={styles.formContainer}>
            <FormField placeholder='Email' name="email" type="input" rules={{ required: "Email is required" }} />
            <FormField type='input' label="Address" name="address" rules={{ required: "Address is required" }} />
            <FormField type='input' label="Town / City" name="town" rules={{ required: "Town / City is required" }} />
            <FormField type='input' label="Postcode" name="postcode" rules={{ required: "Postcode is required" }} />
          </View>
          <View style={styles.footer}>
            <AppButton disabled={isLoading} isLoading={isLoading} text="Update" onPress={handleSubmit(onSubmit)} />
          </View>
        </FormProvider>
      </Scrollable>
    </AppWrapper>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    padding: hp(2),
    paddingBottom: hp(5),
  },
  title: {
    marginTop: hp(4),
    fontWeight: 'bold',
  },
  formContainer: {
    paddingVertical: hp(2),
    flex: 1,
    marginTop: hp(2),
  },
  productList: {
    gap: hp(2),
  },
  productItem: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  itemContent: {
    flexDirection: 'row',
    gap: hp(1),
  },
  imageWrapper: {
    padding: hp(1),
    borderRadius: hp(1),
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
    position: 'relative',
  },
  productImage: {
    height: hp(7),
    width: hp(7),
    resizeMode: 'contain',
  },
  trashButton: {
    position: 'absolute',
    bottom: hp(1),
    left: hp(1),
    padding: hp(0.4),
    backgroundColor: Colors.white,
    borderRadius: hp(4),
    ...shadow,
  },
  cartIcon: {
    height: hp(3),
    width: hp(5),
    resizeMode: 'contain',
  },
  priceText: {
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: wp(90),
    marginBottom: hp(6),
    alignSelf: 'center',
  },
});
