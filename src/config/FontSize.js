import { Dimensions } from "react-native";

const screenWidth = Dimensions.get("window").width;

export const getFontSize = (baseSize) => {
  const scaleFactor = screenWidth / 375;
  const newSize = baseSize * scaleFactor;
  return Math.round(newSize);
};
