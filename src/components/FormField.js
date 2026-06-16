import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput } from 'react-native';
import React, { useRef, useState } from 'react';
import { Controller, useFormContext, useWatch } from 'react-hook-form';

import VectorIcons, { iconLibName } from '../config/VectorIcons';
import { Colors, dummyImage, getFontSize, hp, shadow, wp } from '../config';
import AppInputField from '../core/AppInputField';
import AppText, { Variant } from '../core/AppText';
import { countryCodes } from '../utilities/DummyData';
import RbSheetComponet from './RbSheetComponet';
import CountrySelectionSheet from './CountrySelectionSheet';
import { openGallery } from '../utilities/helperFunctions';

const FormField = ({
    name,
    label,
    type = "input",
    rules = {},
    placeholder
}) => {
    const { control, formState: { errors } } = useFormContext();
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    // console.log("rerrrr", errors);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [countryCodeData, setCountryCodeData] = useState(countryCodes);
    const [country, setCountry] = useState({ id: 160, code: "PK", name: "Pakistan", callingCode: "+92", flag: "🇵🇰" },);
    const countryCodeSheetRef = useRef();
    const value = useWatch({ control, name });
    // console.log("value", value);

    const handleSearch = (text) => {
        const filteredData = countryCodes.filter((item) => item.name.toLowerCase().includes(text.toLowerCase()));
        setCountryCodeData(filteredData);
    };

    const handleSelectCountry = (item) => {
        setCountry(item);
        countryCodeSheetRef?.current?.close();
    };
    const togglePasswordVisibility = () => {
        setIsPasswordVisible(prev => !prev);
    };
    const handleRemoveImage = () => {
        setValue(name, null);
    };
    const handlePickImage = async () => {
        const image = await openGallery();
        if (image) {
            setValue(name, image);
        }
    };
    return (
        <View>
            <Controller
                control={control}
                name={name}
                rules={rules}
                render={({ field: { onChange } }) => (
                    type === "passwordInput" ? (
                        <AppInputField
                            label={label}
                            value={value}
                            placeholder={placeholder}
                            onChangeText={(text) => onChange(text)}
                            secureTextEntry={!isPasswordVisible}
                            endIcon={
                                <TouchableOpacity style={{ marginRight: hp(1) }} onPress={togglePasswordVisibility}>
                                    <VectorIcons color={Colors.gray40} name={iconLibName.Ionicons} iconName={isPasswordVisible ? "eye-off" : "eye"} size={wp(5)} />
                                </TouchableOpacity>
                            }
                            error={errors[name]?.message}
                        />
                    ) :
                        type === "phoneInput" ? (
                            <View>
                                <View style={styles.phoneInputContainer}>
                                    <TouchableOpacity
                                        style={styles.flagWithCode}
                                        onPress={() => countryCodeSheetRef?.current?.open()}
                                    >
                                        <AppText style={styles.countryCodeText} variant={Variant.body}>
                                            {country.flag} {'  '}
                                            <VectorIcons
                                                name={iconLibName.Feather}
                                                iconName="chevron-down"
                                                size={wp(5)}
                                                color={Colors.black}
                                            />
                                        </AppText>
                                    </TouchableOpacity>
                                    <TextInput
                                        placeholder={placeholder}
                                        value={value?.phone?.replace(country.callingCode, '')}
                                        onChangeText={(text) => {
                                            const phoneNumber = country.callingCode + text;
                                            onChange({ ...value, phone: phoneNumber, country: country });
                                        }}
                                        style={styles.input}
                                        placeholderTextColor={Colors.grayCE}
                                        keyboardType="phone-pad"
                                    />
                                </View>
                                <AppInputField
                                    value={country.name}
                                    editable={false}
                                    placeholder="Country"
                                    error={!country.name && "Please select country"}
                                    style={{ marginTop: hp(1.5) }}
                                />
                            </View>
                        )

                            : type === "photo" ? (
                                <View style={{ marginBottom: hp(2) }}>
                                    <View >
                                        <AppText variant={Variant.boldCaption} style={styles.label}>{label}</AppText>
                                        <View style={styles.userInfo}>
                                            <View style={styles.imageWrapper}>
                                                <Image
                                                    source={value?.path ? { uri: value.path } : dummyImage}
                                                    style={styles.profileImage}
                                                />
                                            </View>
                                        </View>
                                        <TouchableOpacity onPress={handlePickImage} style={styles.editContainer} >
                                            <VectorIcons name={iconLibName.MaterialIcons} iconName="edit" size={wp(4)} color={Colors.white} />
                                        </TouchableOpacity>
                                        {value?.path && (
                                            <TouchableOpacity
                                                onPress={handleRemoveImage}
                                                style={[styles.editContainer, styles.crossIcon]}
                                            >
                                                <VectorIcons
                                                    name={iconLibName.Entypo}
                                                    iconName="cross"
                                                    size={wp(5)}
                                                    color={Colors.white}
                                                />
                                            </TouchableOpacity>
                                        )}
                                    </View>
                                    {errors[name] && (
                                        <AppText style={[globalStyles.errorText, {}]}>
                                            {errors[name]?.message}
                                        </AppText>
                                    )}
                                </View>
                            )
                                : (
                                    <AppInputField
                                        label={label}
                                        value={value}
                                        onChangeText={(text) => onChange(text)}
                                        placeholder={placeholder}
                                        error={errors[name]?.message}
                                    />
                                )
                )}
            />
            <RbSheetComponet
                ref={countryCodeSheetRef}
                height={hp(89)}
                bgColor={Colors.white}
            // wrapperColor={Colors.black03}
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
    )
}

export default FormField;

const styles = StyleSheet.create({
    eyeIcon: {
        height: hp(2),
        width: hp(2),
        resizeMode: 'contain',
    },
    errorText: {
        color: Colors.red,
        fontSize: getFontSize(12),
        marginBottom: hp(1),
        marginLeft: hp(1.5)
    },
    phoneInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.whiteF8,
        borderRadius: hp(4),
        paddingHorizontal: 8,
        height: hp(6),
        borderWidth: 0.8,
        borderColor: Colors.grayCE,
        marginBottom: hp(.4),
    },
    flagWithCode: {
        height: 48,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: hp(1),
    },
    countryCodeText: {
        borderRightWidth: 1,
        borderColor: Colors.black,
        paddingRight: hp(1),
    },
    imageWrapper: {
        height: hp(12),
        width: hp(12),
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: hp(15),
        overflow: 'hidden',
    },
    profileImage: {
        height: "100%",
        width: "100%",
        resizeMode: 'cover',
    },
    editContainer: {
        height: hp(3.2),
        width: hp(3.2),
        backgroundColor: Colors.primary,
        borderRadius: hp(5),
        position: 'absolute',
        bottom: 5,
        left: 0,
        alignItems: 'center',
        justifyContent: 'center',
        ...shadow,
    },
    pencilIcon: {
        height: hp(2.2),
        width: hp(2.2),
        resizeMode: 'contain',
    },
    crossIcon: {
        left: wp(20),
        top: hp(5),
        backgroundColor: Colors.red,
        height: hp(3),
        width: hp(3),
    },
    pickerBackground: {
        backgroundColor: Colors.white,
    },
});
