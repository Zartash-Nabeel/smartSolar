// ProductsFilterModal.js
import React from 'react';
import { Modal, View, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import AppText, { Variant } from '../core/AppText';
import AppInputField from '../core/AppInputField';
import { Colors, hp } from '../config';
import DropdownComponent from './DropdownComponent';

const ProductsFilterModal = ({
    isVisible,
    onClose,
    brand,
    setBrand,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    clearFilter,
    serviceFilter,
    brandList = [],
    locationList = [],
    typeList = [],
    packageSizeList = [],
    setLocation,
    setType,
    setPackageSize,
    location,
    type,
    packageSize
}) => {
    return (
        <Modal visible={isVisible} animationType="slide" transparent>
            <Pressable onPress={onClose} style={styles.modalOverlay}>
                <Pressable style={styles.modalContainer}>
                    <AppText variant={Variant.mediumTitle}>Filter Products</AppText>
                    {serviceFilter ?
                        <View>
                            <DropdownComponent
                                value={location}
                                placeholder="Location"
                                data={locationList?.map(item => ({ label: item, value: item }))}
                                onSelect={item => setLocation(item.value)}
                            />
                            <DropdownComponent
                                value={type}
                                placeholder="Type"
                                data={typeList?.map(item => ({ label: item, value: item }))}
                                onSelect={item => setType(item.value)}
                        
                            />
                            <DropdownComponent
                                value={packageSize}
                                placeholder="Package Size"
                                data={packageSizeList?.map(item => ({ label: item, value: item }))}
                                onSelect={item => setPackageSize(item.value)}
                            />
                        </View> :
                        <View>
                            <DropdownComponent
                                value={brand}
                                placeholder="Brand"
                                data={brandList?.map(item => ({ label: item, value: item }))}
                                onSelect={item => setBrand(item.value)}
                            />
                            <AppInputField
                                value={minPrice}
                                onChangeText={setMinPrice}
                                placeholder="Min Price"
                                keyboardType="numeric"
                                style={styles.input}
                            />
                            <AppInputField
                                value={maxPrice}
                                onChangeText={setMaxPrice}
                                placeholder="Max Price"
                                keyboardType="numeric"
                                style={styles.input}
                            />
                        </View>
                    }
                    <View style={styles.modalButtons}>
                        <TouchableOpacity onPress={clearFilter} style={styles.clearButton}>
                            <AppText color={Colors.white}>Clear</AppText>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={onClose} style={styles.applyButton}>
                            <AppText color={Colors.white}>Apply</AppText>
                        </TouchableOpacity>
                    </View>
                </Pressable>
            </Pressable>
        </Modal>
    );
};

export default ProductsFilterModal;

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        width: '90%',
        backgroundColor: Colors.white,
        padding: hp(2),
        borderRadius: hp(1),
    },
    input: {
        marginVertical: hp(1),
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: hp(2),
    },
    applyButton: {
        backgroundColor: Colors.primary,
        paddingVertical: hp(1),
        paddingHorizontal: hp(3),
        borderRadius: hp(1),
    },
    clearButton: {
        backgroundColor: 'red',
        paddingVertical: hp(1),
        paddingHorizontal: hp(3),
        borderRadius: hp(1),
    },
});
