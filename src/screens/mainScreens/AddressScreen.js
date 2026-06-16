import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText, { Variant } from '../../core/AppText';
import Scrollable from '../../core/Scrollable';
import { FormProvider, useForm } from 'react-hook-form';
import FormField from '../../components/FormField';
import { Colors, hp, wp } from '../../config';
import AppWrapper from '../../core/AppWrapper';
import AppButton from '../../core/AppButton';

const AddressScreen = () => {

    const formMethods = useForm({
        defaultValues: {
            address: null,
            town: '',
            postcode: '',
        },
    });

    const { handleSubmit } = formMethods;

    const onSubmit = (data) => {
        console.log('Form Data:', data);
    };

    return (
        <AppWrapper>
            <View style={styles.container}>
                <FormProvider {...formMethods}>
                    <Scrollable containerStyle={styles.scrollableContainer}>
                        <AppText style={{marginBottom: hp(1)}} color={Colors.black} variant={Variant.title}>
                            Shipping Address
                        </AppText>
                        <AppText style={{marginBottom: hp(1)}} color={Colors.black} variant={Variant.body}>
                            Country
                        </AppText>
                        <AppText color={Colors.black} variant={Variant.mediumTitle}>
                            Pakistan
                        </AppText>
                        <View style={{marginTop: hp(2)}}>
                            <FormField type='input' label="Address" name="address" />
                            <FormField type='input' label="Town / City" name="town" />
                            <FormField type='input' label="Postcode" name="postcode" />
                        </View>
                    </Scrollable>
                    <AppButton
                        onPress={handleSubmit(onSubmit)}
                        text="Save"
                        style={{marginBottom: hp(4)}}
                    />
                </FormProvider>
            </View>
        </AppWrapper>

    );
};

export default AddressScreen;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: wp(4),
        flex: 1,
        backgroundColor: '#fff', 
        marginTop: hp(4),
    },
    scrollableContainer: {
        flexGrow: 1,
        paddingVertical: hp(2),
    },
    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-end",
        marginTop: hp(2),
        marginBottom: hp(1),
    },
    buttonHalf: {
        width: "48%",
    },
});
