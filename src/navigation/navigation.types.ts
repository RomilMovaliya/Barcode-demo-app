import { RouteProp } from "@react-navigation/native";
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

export type RootStackParamList = {
  Login: undefined;
  Splash: undefined;
  BarCodeScreen: undefined;
  BarcodeReaderScreen: undefined;
};

export type MainStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type ScreenRouteProp<T extends keyof RootStackParamList> = RouteProp<
  RootStackParamList,
  T
>;

export type RootStackNavigationProp =
  NativeStackNavigationProp<RootStackParamList>;
