import { Platform } from "react-native";
import { getBundleId } from "react-native-device-info";

const shortCodes = {
  payanam:'7a6d0e',
};

const appIds = {

  payanam: Platform.select({
    ios: "com.payanam.driver",
    android: "com.payanam.driver",
  }),
};

export { appIds, shortCodes };
