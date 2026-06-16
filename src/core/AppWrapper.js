import React from "react"
import { StatusBar, SafeAreaView, View } from "react-native"
import { Colors } from "../config"


const AppWrapper = ({ children, color = Colors.white, statusBarColor = Colors.white, withoutStatusBar }) => {
    // console.log('statusBarColor', statusBarColor);
    return (
        <>
            {!withoutStatusBar ?
                <>
                    <SafeAreaView style={{ flex: 0, backgroundColor: statusBarColor }} />
                    <SafeAreaView
                        style={{
                            flex: 1,
                            backgroundColor: color ? color : Colors.white,
                        }}>
                        <StatusBar barStyle={'dark-content'} backgroundColor={statusBarColor} />
                        {children}
                    </SafeAreaView >
                </>
                :
                <>
                    <View
                        style={{
                            flex: 1,
                            backgroundColor: color ? color : Colors.white,
                        }}>
                        <StatusBar barStyle={'dark-content'} backgroundColor={statusBarColor} />
                        {children}
                    </View >
                </>
            }
        </>
    )
}

export default AppWrapper
