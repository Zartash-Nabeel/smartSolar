import React, { useRef, useState, useEffect } from "react";
import { TextInput, View, StyleSheet } from "react-native";
import { Colors, getFontSize, hp, wp } from "../config";
import AppText from "../core/AppText";

const OtpInput = ({ apiErrors, setOtp, setApiErrors }) => {
  const [inputValues, setInputValues] = useState(["", "", "", ""]);
  const inputRefs = useRef([...Array(4)].map(() => React.createRef()));

  useEffect(() => {
    const otpString = inputValues.join("");
    setOtp(otpString);
  }, [inputValues]);

  const handleTextChange = (text, index) => {
    const newValues = [...inputValues];
    newValues[index] = text;
    setInputValues(newValues);
    setApiErrors(null);

    // Move to next input if text is entered
    if (text && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].current.focus();
    }
  };

  const handleKeyPress = ({ nativeEvent }, index) => {
    if (nativeEvent.key === "Backspace" && !inputValues[index] && index > 0) {
      inputRefs.current[index - 1].current.focus();
    }
  };

  return (
    <>
      <View style={styles.container}>
        {inputRefs.current.map((ref, index) => (
          <TextInput
            key={index}
            ref={ref}
            style={[
              styles.input,
              { borderColor: apiErrors ? Colors.red : Colors.gray40 },
            ]}
            value={inputValues[index]}
            onChangeText={(text) => handleTextChange(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            keyboardType="numeric"
            maxLength={1}
            autoCapitalize="none"
            autoCorrect={false}
          />
        ))}
      </View>
      {apiErrors && (
        <AppText color={Colors.red} variant={"body"}>
          {apiErrors}
        </AppText>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    width: wp(90),
  },
  input: {
    width: wp(14),
    height: hp(7.5),
    margin: wp(2.2),
    textAlign: "center",
    fontSize: getFontSize(30),
    borderColor: Colors.red,
    borderWidth: 1,
    borderRadius: hp(0.7),
    color: Colors.black,
    backgroundColor: Colors.whiteF8,
  },
});

export default OtpInput;
