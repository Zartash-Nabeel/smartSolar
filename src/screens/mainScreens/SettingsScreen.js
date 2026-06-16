import React from 'react';
import { StyleSheet, Touchable, TouchableOpacity, View } from 'react-native';
import AppText, { Variant } from '../../core/AppText';
import { Colors, FontFamily, hp, } from '../../config';
import AppWrapper from '../../core/AppWrapper';
import VectorIcons, { iconLibName } from '../../config/VectorIcons';
import Scrollable from '../../core/Scrollable';
import { useNavigation } from '@react-navigation/native';
import { screenNames } from '../../navigators/screenNames';
import { logout } from '../../redux/authSlice';
import { useDispatch } from 'react-redux';
import { CommonActions } from '@react-navigation/native';

const settingsOptions = [
    { id: '1', title: 'Profile', route: screenNames.PROFILE, },
    // { id: '2', title: 'Address', route: screenNames.ADDRESS_SCREEN, },
    { id: '4', title: 'Terms & Conditions', route: screenNames.TERMS_AND_CONDITIONS, },
];

const SettingsScreen = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    return (
        <AppWrapper>
            <Scrollable
                containerStyle={styles.container}
                showsVerticalScrollIndicator={false}
            >
                <AppText style={styles.title} variant={Variant.title} color={Colors.black}>
                    Settings
                </AppText>
                <AppText style={styles.sectionTitle} variant={Variant.subtitle} color={Colors.black}>
                    Personal
                </AppText>
                {settingsOptions.map((item, index) => (
                    <TouchableOpacity onPress={() => {
                        if (item.route === screenNames.PROFILE) {
                            // Navigate to tab screen (e.g., Profile)
                            navigation.navigate(screenNames.TAB_NAVIGATION, {
                                screen: screenNames.PROFILE,
                            });
                        } else {
                            // Navigate to non-tab stack screen
                            navigation.navigate(item.route);
                        }
                    }}
                        key={index} style={styles.optionRow}>
                        <AppText style={styles.optionText} variant={Variant.mediumTitle} color={Colors.black}>
                            {item.title}
                        </AppText>
                        <VectorIcons
                            name={iconLibName.Ionicons}
                            iconName="chevron-forward"
                            size={hp(2)}
                            color={Colors.black}
                        />
                    </TouchableOpacity>
                ))}
                

<TouchableOpacity
  onPress={() => {
    dispatch(logout()); // Clear Redux or app state

    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'sign_in' }], // screenNames.SIGN_IN
      })
    );
  }}
>
  <AppText variant={Variant.bodyBold}>Logout</AppText>
</TouchableOpacity>
            </Scrollable>
        </AppWrapper>
    );
};

export default SettingsScreen;

const styles = StyleSheet.create({
    container: {
        padding: hp(2),
        paddingBottom: hp(5),
    },
    title: {
        marginTop: hp(4),
        fontWeight: 'bold',
        marginBottom: hp(2),
    },
    sectionTitle: {
        marginBottom: hp(2),
        fontWeight: 'bold',
    },
    optionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: hp(1.5),
        borderBottomWidth: 1,
        borderBottomColor: Colors.whiteF2,
        marginBottom: hp(2),
    },
    optionText: {
        fontFamily: FontFamily.OpenSansLight,
    },
    logoutText: {
        fontFamily: FontFamily.OpenSansLight,
    },
});
