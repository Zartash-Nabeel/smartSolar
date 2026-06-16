import React, { useRef } from 'react';
import { TextInput, View, Text, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import AppText, { Variant } from './AppText';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Replace with your preferred icon library
import { Colors, FontFamily, getFontSize, hp, wp } from '../config';

const AppInputField = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  error,
  style,
  inputStyle,
  wrapperStyle,
  labelStyle,
  startIcon,
  endIcon,
  onEndIconPress,
  ...props
}) => {
  const inputRef = useRef()
  return (
    <View style={[styles.container, style]}>
      {label && (
        <AppText variant={Variant.caption} style={[styles.label, labelStyle]}>
          {label}
        </AppText>
      )}
      <Pressable onPress={() => inputRef.current.focus()} style={[styles.inputWrapper, wrapperStyle]}>
        {startIcon}
        <TextInput
          ref={inputRef}
          style={[styles.input, inputStyle, startIcon && { paddingLeft: 10 }, endIcon && { paddingRight: 10 }]}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          // placeholderTextColor={Colors.gray77}
          placeholderTextColor={Colors.grayCE}
          {...props}
        />
        {endIcon && (
          <TouchableOpacity onPress={onEndIconPress}>
            {endIcon}
          </TouchableOpacity>
        )}
      </Pressable>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // marginBottom: 15,
    marginBottom: hp(1.5),
  },
  label: {
    marginBottom: 5,
    marginLeft: wp(2.5),
    color: Colors.black33
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.whiteF8,
    borderRadius: hp(4),
    paddingHorizontal: 8,
    height: hp(6),
    borderWidth:0.8,
    borderColor:Colors.grayCE
  },
  input: {
    flex: 1,
    paddingHorizontal: 10,
    // fontSize: 16,
    fontSize: getFontSize(12),
    fontFamily: FontFamily.RobotoRegular,
    color: Colors.black
  },
  startIcon: {
    marginLeft: 10,
  },
  endIcon: {
    marginRight: 10,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: hp(0.4),
    marginLeft:hp(1.5)
  },
});

export default AppInputField;
