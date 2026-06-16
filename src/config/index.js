import Colors from './Colors'
import { hp } from './Dimensions'
export { default as Colors } from './Colors'
export { default as FontFamily } from './FontFamily'
export * from './Dimensions'
export * from './FontSize'
export * from './Images'
export const shadow = {
  shadowColor: Colors.black04,
  shadowOffset: {
    width: 0,
    height: 1,
  },
  shadowOpacity: 0.16,
  shadowRadius: hp(4),
  elevation: 3,
};