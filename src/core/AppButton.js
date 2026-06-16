import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import AppText, { Variant } from './AppText';
import { Colors, FontFamily, getFontSize, hp } from '../config';
import { BarIndicator } from 'react-native-indicators';

const AppButton = ({ 
    text, 
    textStyle, 
    style, 
    onPress, 
    color = Colors.white, 
    isLoading, 
    startIcon, 
    disabled, 
    bgColor 
}) => {
    const backgroundColor = bgColor || (disabled ? Colors.gray07 : Colors.primary);
    
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[styles.mainContainer, style, { backgroundColor }]}
            disabled={isLoading || disabled}
        >
            {isLoading ? (
                <BarIndicator count={6} color={Colors.white} size={getFontSize(16)} />
            ) : (
                <>
                    {startIcon}
                    <AppText 
                        variant={Variant.body} 
                        color={color} 
                        style={[styles.btnText, textStyle]}
                    >
                        {text}
                    </AppText>
                </>
            )}
        </TouchableOpacity>
    );
};

export default AppButton;

const styles = StyleSheet.create({
    mainContainer: {
        height: hp(5.5),
        width: '100%',
        borderRadius: hp(1.2),
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        paddingHorizontal: hp(1),
    },
    btnText: {
        fontFamily: FontFamily.RobotoMedium,
    },
});
