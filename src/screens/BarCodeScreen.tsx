import { StyleSheet, View, Text, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import Barcode from '@kichiyaki/react-native-barcode-generator'
import { supabase } from '../../supabase'
import { SafeAreaView } from 'react-native-safe-area-context'

const BarCodeScreen = () => {
  const [barcodes, setBarcodes] = useState<{ code: string }[]>([])

  useEffect(() => {
    const fetchBarcode = async () => {
      const { data, error } = await supabase
        .from('barcodes')
        .select('code')

      console.log('data', data)

      if (!error && data) {
        setBarcodes(data)
      }
    }

    fetchBarcode()
  }, [])

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>BarCodeScreen</Text>

      <FlatList
        data={barcodes}
        keyExtractor={(item, index) => item.code + index}
        renderItem={({ item }) => (
          <View style={styles.barcodeContainer}>
            <Text>{item.code}</Text>
            <Barcode
              value={item.code}
              format="CODE128"
              height={80}
              maxWidth={220}
            />
          </View>
        )}
      />
    </SafeAreaView>
  )
}

export default BarCodeScreen


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginBottom: 20,
    fontSize: 18,
  },
  barcodeContainer: {
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'black',
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderRadius: 10,
    width: '100%',
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
})