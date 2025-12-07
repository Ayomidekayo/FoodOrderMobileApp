import { View, Text } from 'react-native'
import{SafeAreaView} from "react-native-safe-area-context"
import React from 'react'
import { Slot } from 'expo-router'

const _layout = () => {
  return (
    <SafeAreaView>
      <Text>auth_alayout</Text>
      <Slot/>
    </SafeAreaView>
  )
}

export default _layout
