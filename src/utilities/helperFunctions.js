import { Alert, Image, Platform, Text, View } from "react-native";
import { Colors, tabCart, tabHome, tabNotification, tabProfile, tabWishlist } from "../config";
import { screenNames } from "../navigators/screenNames";
import { showToast, toastTypes } from "../config/ToastConfig";
import ImageCropPicker from "react-native-image-crop-picker";
import { requestStoragePermission } from "../permissions/MediaPermissions";

export const isIOS = Platform.OS === 'ios'
export const getIconTabBarIcon = (routeName, focused, size, activeTabStyle) => {
    let iconStyle = focused
        ? {
            height: size,
            width: size,
        }
        : {
            height: size - 3,
            width: size - 3,
            tintColor: Colors.primary,
        };
    let imageProps = {
        source: tabHome,
        style: iconStyle,
        resizeMode: "contain",
    };
    if (routeName === screenNames.HOME)
        imageProps.source = tabHome;
    else if (routeName === screenNames.WISHLIST)
        imageProps.source = tabWishlist
    else if (routeName === screenNames.CART)
        imageProps.source = tabCart
    else if (routeName === screenNames.NOTIFICATION)
        imageProps.source = tabNotification
    else if (routeName === screenNames.PROFILE)
        imageProps.source = tabProfile

    return (
        <View>
            {routeName === "Notifications" ? (
                <View>
                    <Text>

                    </Text>
                </View>
            ) : routeName === "Messages" ? (
                <View>
                    <Text>

                    </Text>
                </View>
            ) : null}
            <Image {...imageProps} />

            <View style={[activeTabStyle, { backgroundColor: focused ? Colors.primary : Colors.white }]} />
        </View>
    );
};
export const openGallery = async (options = {}) => {
    try {
        const gellaryPermission = await requestStoragePermission()
        if (!gellaryPermission) {
            showToast('Gallery permission not granted', 'Permission Error', toastTypes.error)
        }
        return new Promise((resolve, reject) => {
            ImageCropPicker.openPicker({
                multiple: false,
                height: 400,
                width: 400,
                cropping: true,
                ...options,
                mediaType: "any"

            })
                .then((images) => resolve(images))
                .catch((err) => reject(err))
        })
    } catch (error) {
        console.log("Error in opening gallery ::: ", error.toString())
    }
}

export const truncateText = (text, maxLength) => {
    if (!text || text == "") return ""
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text
}
