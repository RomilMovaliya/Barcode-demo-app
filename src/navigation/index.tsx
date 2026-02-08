import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import LoginScreen from "../screens/LoginScreen";
import SplashScreen from "../screens/SplashScreen";
import { RootStackParamList } from "./navigation.types";
import { Routes } from "./router";
import BarCodeScreen from "../screens/BarCodeScreen";
import BarcodeReaderScreen from "../screens/BarcodeReaderScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function Navigation() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{ headerShown: false }}
                initialRouteName={Routes.Splash}
            >
                <Stack.Screen name={Routes.Login} component={LoginScreen} />
                <Stack.Screen name={Routes.Splash} component={SplashScreen} />
                <Stack.Screen name={Routes.BarCodeScreen} component={BarCodeScreen} />
                <Stack.Screen name={Routes.BarcodeReaderScreen} component={BarcodeReaderScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
