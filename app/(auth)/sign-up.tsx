import { View, Text, Button } from 'react-native'
import React from 'react'
import { router } from 'expo-router'

const SignUpup = () => {
  return (
    <View>
      <Text>Sign-up</Text>
       <Button title='Sign in' onPress={() => router.push("/sign-in")}/>
    </View>
  )
}

export default SignUpup