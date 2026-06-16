import React, { memo } from 'react';
import { Text, StyleSheet } from 'react-native';
import { Colors, FontFamily, getFontSize } from '../config';

const AppText = ({
  children,
  variant = 'body',
  color = Colors.black,
  style,
  ...props
}) => {
  return (
    <Text style={[styles[variant], { color }, style]} {...props}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: getFontSize(24),
    fontFamily: FontFamily.RobotoBold,
  },
  smallTitle: {
    fontSize: getFontSize(17),
    fontFamily: FontFamily.RobotoBold,
  },
  mediumTitle: {
    fontSize: getFontSize(16),
    fontFamily: FontFamily.RobotoMedium,
  },
  subtitle: {
    fontSize: getFontSize(18),
    fontFamily: FontFamily.RobotoMedium,
  },
  body: {
    fontSize: getFontSize(14),
    fontFamily: FontFamily.RobotoRegular,
  },
  bodyBold: {
    fontSize: getFontSize(14),
    fontFamily: FontFamily.RobotoBold,
  },
  caption: {
    fontSize: getFontSize(12),
    fontFamily: FontFamily.RobotoRegular,
  },
  smallText: {
    fontSize: getFontSize(10),
    fontFamily: FontFamily.RobotoRegular,
  },

});

export default memo(AppText)


export const Variant = {
  title: "title",
  smallTitle: "smallTitle",
  mediumTitle: 'mediumTitle',
  bodyBold: "bodyBold",
  subtitle: "subtitle",
  body: "body",
  caption: "caption",
  chatName: "chatName",
  chatMessage: "chatMessage",
  chatTime: "chatTime",
  smallText: 'smallText'
};