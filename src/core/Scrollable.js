import { ScrollView } from 'react-native'
import React, { memo } from 'react'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'

const Scrollable = ({ children, hasInput, horizontal, containerStyle, style }) => {

    if (hasInput) {
        return (
            <KeyboardAwareScrollView
                overScrollMode='never'
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={containerStyle}
                horizontal={horizontal}
                style={style}
                bounces={false}>
                {children}
            </KeyboardAwareScrollView>
        );
    } else {
        return (
            <ScrollView
                overScrollMode='never'
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={containerStyle}
                horizontal={horizontal}
                bounces={false}>
                {children}
            </ScrollView>
        )
    }
}

export default memo(Scrollable)