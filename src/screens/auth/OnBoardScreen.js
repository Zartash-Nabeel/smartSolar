import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { appLogo, Colors, getFontSize, hp, shadow, wp } from '../../config';
import AppText, { Variant } from '../../core/AppText';
import AppButton from '../../core/AppButton';
import VectorIcons, { iconLibName } from '../../config/VectorIcons';
import { screenNames } from '../../navigators/screenNames';
import { useNavigation } from '@react-navigation/native';

const OnBoardScreen = () => {
    const navigation = useNavigation()
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <View style={styles.logoContainer}>
                    <Image source={appLogo} style={styles.logo} />
                </View>
                <AppText style={styles.title} variant={Variant.title} color={Colors.black}>
                    Smart Solar
                </AppText>
                <AppText style={styles.description} variant={Variant.body} color={Colors.black65}>
                    Smart Solar App – Optimize,{"\n"} Monitor, and Save with Solar{"\n"} Intelligence
                </AppText>
            </View>
            <View style={styles.footer}>
                <AppButton  onPress={() => navigation.navigate(screenNames.SIGN_UP)} text="Let's get started" />
                <View style={styles.loginContainer}>
                    <AppText variant={Variant.body} color={Colors.greyText}>
                        I already have an account
                    </AppText>
                    <TouchableOpacity
                        onPress={() => navigation.navigate(screenNames.SIGN_IN)}
                        style={{ height: hp(4), width: hp(4), borderRadius: hp(3), backgroundColor: Colors.primary, alignItems: "center", justifyContent: "center" }}>
                        <VectorIcons name={iconLibName.AntDesign} iconName="arrowright" size={20} color={Colors.white} />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default OnBoardScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        marginTop: hp(15),
    },
    logoContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: hp(1),
        // ...shadow,
        backgroundColor: 'white',
        borderRadius: hp(10),
        overflow: 'hidden',
    },
    logo: {
        width: hp(15),
        height: hp(15),
        resizeMode: 'contain',
        borderRadius: hp(10),
    },
    title: {
        marginTop: hp(2),
        fontSize: getFontSize(50),
        fontWeight: 'bold',
    },
    description: {
        marginTop: hp(2),
        textAlign: 'center',
        fontSize: getFontSize(16),
        lineHeight: hp(3),
    },
    footer: {
        alignItems: 'center',
        justifyContent: 'flex-end',
        width: wp(80),
        marginVertical: hp(4),
    },
    loginContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: hp(1),
        width: wp(80),
        justifyContent: 'center',
        marginTop: hp(2),
    },
});