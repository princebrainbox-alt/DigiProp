import { fontFamilies } from "./tokens";

import poppinsBold from "../../assets/fonts/Poppins-Bold.ttf";
import poppinsMedium from "../../assets/fonts/Poppins-Medium.ttf";
import poppinsRegular from "../../assets/fonts/Poppins-Regular.ttf";
import poppinsSemiBold from "../../assets/fonts/Poppins-SemiBold.ttf";

/** Pass this map to Expo's `useFonts` hook in the root layout. */
export const appFonts = {
  [fontFamilies.regular]: poppinsRegular,
  [fontFamilies.medium]: poppinsMedium,
  [fontFamilies.semibold]: poppinsSemiBold,
  [fontFamilies.bold]: poppinsBold,
};
