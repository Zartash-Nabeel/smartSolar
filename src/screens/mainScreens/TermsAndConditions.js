import React from 'react';
import { View, StyleSheet } from 'react-native';

import AppText, { Variant } from '../../core/AppText';
import Scrollable from '../../core/Scrollable';
import AppWrapper from '../../core/AppWrapper';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import { hp, wp } from '../../config';

const TermsAndConditions = () => {
    return (
        <AppWrapper>
            <View style={styles.container}>
                <Scrollable containerStyle={styles.scrollableContainer}>
                    <AppText color={Colors.black} variant={Variant.title}>
                        Terms and Conditions
                    </AppText>

                    <AppText color={Colors.black} variant={Variant.mediumTitle}>
                        1. Introduction
                    </AppText>
                    <AppText color={Colors.black} variant={Variant.body}>
                        Welcome to our solar solutions app. By using this app, you agree to the terms and conditions set forth below. Please read them carefully before using the app or accessing any service.
                    </AppText>

                    <AppText color={Colors.black} variant={Variant.mediumTitle}>
                        2. Services Offered
                    </AppText>
                    <AppText color={Colors.black} variant={Variant.body}>
                        Our app provides information, booking, and purchasing options for solar products, installation services, maintenance services, and solar consultancy.
                    </AppText>

                    <AppText color={Colors.black} variant={Variant.mediumTitle}>
                        3. User Responsibilities
                    </AppText>
                    <AppText color={Colors.black} variant={Variant.body}>
                        Users are responsible for providing accurate information while using the app and must not engage in any unlawful activity through the app. Misuse of the services may result in termination of access.
                    </AppText>

                    <AppText color={Colors.black} variant={Variant.mediumTitle}>
                        4. Payments and Refunds
                    </AppText>
                    <AppText color={Colors.black} variant={Variant.body}>
                        All payments made through the app are subject to our payment gateway's terms. Refunds for services or products will only be considered under specific conditions outlined in our refund policy.
                    </AppText>

                    <AppText color={Colors.black} variant={Variant.mediumTitle}>
                        5. Intellectual Property
                    </AppText>
                    <AppText color={Colors.black} variant={Variant.body}>
                        All content, designs, logos, and assets within the app are the property of the app owner and protected by copyright laws. Unauthorized use is strictly prohibited.
                    </AppText>

                    <AppText color={Colors.black} variant={Variant.mediumTitle}>
                        6. Limitation of Liability
                    </AppText>
                    <AppText color={Colors.black} variant={Variant.body}>
                        We are not liable for any direct or indirect damages that result from the use of our app or services, including service delays, data loss, or technical issues.
                    </AppText>

                    <AppText color={Colors.black} variant={Variant.mediumTitle}>
                        7. Updates to Terms
                    </AppText>
                    <AppText color={Colors.black} variant={Variant.body}>
                        We reserve the right to update these terms and conditions at any time. Continued use of the app signifies your acceptance of any changes made.
                    </AppText>

                    <AppText color={Colors.black} variant={Variant.mediumTitle}>
                        8. Contact Us
                    </AppText>
                    <AppText color={Colors.black} variant={Variant.body}>
                        For any queries regarding these terms or the app's services, please contact our support team through the app or email us at support@example.com.
                    </AppText>
                </Scrollable>
            </View>
        </AppWrapper>
    );
};

export default TermsAndConditions;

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
});
