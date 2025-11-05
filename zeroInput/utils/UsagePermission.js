import { NativeModules } from 'react-native';
const { UsagePermission } = NativeModules;

export default {
  checkPermission: () => UsagePermission.checkPermission(),
  requestPermission: () => UsagePermission.requestPermission(),
};
