import { StyleSheet, Text, View, Button, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import Barcode from '@kichiyaki/react-native-barcode-generator'
import { supabase } from '../../supabase'
import { RootStackNavigationProp } from '../navigation/navigation.types'
import { Routes } from '../navigation/router'
import { SafeAreaView } from 'react-native-safe-area-context'

const LoginScreen = ({ navigation }: { navigation: RootStackNavigationProp }) => {
  const [code, setCode] = useState<string | null>(null)

  const [loading, setLoading] = useState(false)

  const generateBarcode = async () => {
    setLoading(true)
    // 1️⃣ Generate unique value
    const barcodeValue = `BC-${Date.now()}`

    // 2️⃣ Save to Supabase
    const { error } = await supabase
      .from('barcodes')
      .insert({ code: barcodeValue })

    if (error) {
      console.error(error)
      return
    }

    // 3️⃣ Save locally + navigate
    setCode(barcodeValue)
    setLoading(false)
  }

  return (
    <SafeAreaView style={styles.container}>
      {loading && <ActivityIndicator style={{ marginTop: 10 }} />}
      <Text style={styles.title}>Generate Barcode</Text>

      <Button
        title="Generate Barcode"
        disabled={loading}
        onPress={generateBarcode} />


      <Button
        title="View Barcodes"
        disabled={loading}
        onPress={() => navigation.navigate(Routes.BarCodeScreen)} />

      <Button
        title="Barcode reader"
        disabled={loading}
        onPress={() => navigation.navigate(Routes.BarcodeReaderScreen)} />

      {code && (
        <Barcode
          value={code}
          format="CODE128"
          height={80}
          maxWidth={220}
        />
      )}
    </SafeAreaView>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  title: {
    marginBottom: 20,
    fontSize: 18,
  },
})