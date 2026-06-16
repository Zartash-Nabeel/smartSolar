import React from "react";
import { FlatList, Image, Pressable, StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { Colors, getFontSize, height, hp, searchIcons } from "../config";
// import LinearGradient from "react-native-linear-gradient";
import AppText, { Variant } from "../core/AppText";
import VectorIcons, { iconLibName } from "../config/VectorIcons";

const CountrySelectionSheet = ({ data, handlePressItem, handleSearch, onClose }) => {
    const gradientColors = ['#FBFBFB', '#F3F3F3'];
    return (
        <View style={styles.container}>
            <View style={styles.justifyView}>
                <View />
                <TouchableOpacity onPress={onClose}>
                    <VectorIcons name={iconLibName.Entypo} iconName={'cross'} size={28} color={Colors.black33} />
                </TouchableOpacity>
            </View>
            <View style={styles.gradientInputWrapper}>
                <View style={styles.inputWrapper}>
                    <TextInput
                        style={styles.input}
                        placeholder="Search Country"
                        onChangeText={handleSearch}
                        placeholderTextColor={Colors.grey}
                    />
                    <View style={styles.searchButton}>
                        <Image source={searchIcons} style={styles.searchIcon} />
                    </View>
                </View>
            </View>
            <View colors={gradientColors} style={styles.gradientListWrapper}>
                <FlatList
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item) => item.id.toString()}
                    data={data}
                    contentContainerStyle={styles.list}
                    renderItem={({ item, index }) => (
                        <TouchableOpacity
                            onPress={() => handlePressItem(item, index)}
                            style={[
                                styles.item,
                                { borderBottomWidth: index === data.length - 1 ? 0 : 1 },
                            ]}
                        >
                            <AppText color={Colors.greyText} style={styles.itemText} variant={Variant.body}>
                                {`${item?.flag}  ${item?.name || ''} (${item?.callingCode})`}
                            </AppText>
                        </TouchableOpacity>
                    )}
                />
            </View>
        </View>
    );
};

export default CountrySelectionSheet;

const styles = StyleSheet.create({
    container: {
        padding: hp(2),
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    headerText: {
        marginVertical: hp(1),
        fontWeight: "600",
    },
    gradientInputWrapper: {
        borderRadius: hp(4),
        borderWidth: 0.4,
        borderColor: Colors.grayCE,
        height: hp(5.5),
        marginVertical: hp(1),
        backgroundColor: Colors.whiteF8,
    },
    inputWrapper: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: hp(1),
    },
    searchButton: {
        height: hp(3.5),
        width: hp(3.5),
        borderRadius: hp(1.75),
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    input: {
        flex: 1,
        paddingHorizontal: 10,
        fontSize: getFontSize(12),
        fontFamily: FontFamily.RobotoRegular,
        color: Colors.black,
    },
    searchIcon: {
        height: hp(1.5),
        width: hp(1.5),
    },
    justifyView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    searchInput: {
        marginTop: 15,
    },
    list: {
        paddingBottom: hp(18),
    },
    gradientListWrapper: {
        borderRadius: hp(2),
        borderWidth: 0.4,
        height: height * 0.7,
        marginTop: hp(0.5),
        backgroundColor: Colors.whiteF8,
        borderColor: Colors.grayCE,
    },
    item: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 5,
        padding: hp(1.5),
        borderRadius: 12,
        borderBottomWidth: 1,
        borderColor: Colors.grayCE,
    },
    itemText: {
        marginVertical: hp(0.4),
    },
});
