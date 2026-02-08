import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'
import { RootStackNavigationProp } from '../navigation/navigation.types'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Routes } from '../navigation/router'

const SplashScreen = () => {
    const navigation = useNavigation<RootStackNavigationProp>()
    useEffect(() => {
        setTimeout(() => {
            navigation.navigate(Routes.Login);
        }, 2000)
    }, [])
  return (
    <SafeAreaView style={styles.container}>
      <Text>SplashScreen</Text>
    </SafeAreaView>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "pink",
        justifyContent: 'center',
        alignItems: 'center',
    }
})