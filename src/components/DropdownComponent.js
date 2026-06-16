import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { Colors, FontFamily, getFontSize, hp, wp } from '../config';
import VectorIcons, { iconLibName } from '../config/VectorIcons';
import AppText, { Variant } from '../core/AppText';

const DropdownComponent = ({ data, placeholder = 'Select', onSelect, label, onPressAdd, mode, wrapperStyle, onError }) => {
    const [value, setValue] = useState(null);
    const [isFocus, setIsFocus] = useState(false);

    const handleSelect = (item) => {
        setValue(item.value);
        setIsFocus(false);
        onSelect?.(item);
    };

    return (
        <View style={[styles.container, wrapperStyle]}>
            <AppText style={{ marginBottom: hp(1) }} color={Colors.black} variant={Variant.subtitle}>
                {label}
            </AppText>
            <Dropdown
                mode={mode ? mode : "auto"}
                style={[styles.dropdown, isFocus && styles.focusedDropdown]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={data}
                // search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={isFocus ? '...' : placeholder}
                searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={handleSelect}
                renderItem={({ label }) => (
                    <View style={styles.itemContainer}>
                        <AppText variant={Variant.bodyMedium}>{label}</AppText>
                    </View>
                )}

                // flatListProps={{
                //     ListFooterComponent: (
                //         <View style={{ padding: hp(1) }}>
                //             <TouchableOpacity onPress={onPressAdd} style={styles.addButton}>
                //                 <AppText color={Colors.white} variant={Variant.body}>Add {label}</AppText>
                //                 <VectorIcons name={iconLibName.Ionicons} iconName="add" size={20} color={Colors.white} />
                //             </TouchableOpacity>
                //         </View>
                //     )
                // }}
                containerStyle={{
                    borderBottomLeftRadius: hp(1.5),
                    borderBottomRightRadius: hp(1.5),
                    borderTopLeftRadius: mode === "modal" ? hp(1.5) : 0,
                    borderTopRightRadius: mode === "modal" ? hp(1.5) : 0
                }}
            />
            {onError && <AppText variant="caption" style={styles.error}>{onError}</AppText>}
        </View>
    );
};

export default DropdownComponent;

const styles = StyleSheet.create({
    container: {
        marginBottom: hp(2)
    },
    label: {
        fontWeight: "400",
        marginBottom: hp(1),
    },
    dropdown: {
        height: hp(5.6),
        borderColor: Colors.gray40,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 8,
        backgroundColor: Colors.white,
    },
    focusedDropdown: {
        borderColor: 'blue',
    },
    placeholderStyle: {
        fontSize: 16,
        fontFamily: FontFamily.semiBold,
        color: Colors.gray,
    },
    selectedTextStyle: {
        fontSize: getFontSize(14),
        fontFamily: FontFamily.regular,
        color: Colors.darkGray
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 16,
    },
    itemContainer: {
        padding: hp(1),
    },
    addButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: hp(1),
        backgroundColor: Colors.primary,
        borderRadius: hp(1),
    },
    error: {
        color: Colors.red,
        marginLeft: wp(1),
        marginTop: hp(0.5),
    }
});
