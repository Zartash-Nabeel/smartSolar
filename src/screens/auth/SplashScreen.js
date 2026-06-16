import React, { useEffect, useRef } from 'react'
import { Animated, Image, StyleSheet, View } from 'react-native'
import { appLogo, Colors, getFontSize, hp, splashScreen, wp } from '../../config'
import AppWrapper from '../../core/AppWrapper'
import { screenNames } from '../../navigators/screenNames'
import AppText, { Variant } from '../../core/AppText'
import { resetRoot } from '../../navigators/navigationRef'

const SplashScreen = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current
  const moveAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    // Start fade and movement animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(moveAnim, {
        toValue: 0,
        tension: 10,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start()

    // Navigate to the root screen after 1.5 seconds
    const timeout = setTimeout(() => {
      resetRoot({
        index: 0,
        routes: [{ name: screenNames.ROOT_NAVIGATION }],
      })
    }, 1500)

    return () => clearTimeout(timeout)
  }, [fadeAnim, moveAnim])

  return (
    <AppWrapper colors={Colors.white} statusBarColor={Colors.white}>
      <View style={styles.background}>
        <Animated.View style={[styles.animatedView, { opacity: fadeAnim, transform: [{ translateX: moveAnim }] }]}>
          <Image source={appLogo} style={styles.logo} resizeMode='contain' />
          <AppText style={styles.title} variant={Variant.title} color={Colors.black}>
            Smart Solar
          </AppText>
        </Animated.View>
      </View>
    </AppWrapper>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
  },
  animatedView: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    height: wp(60),
    width: wp(60),
  },
  title: {
    marginTop: hp(2),
    fontWeight: 'bold',
    fontSize: getFontSize(44),
  },
})