import { Link } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

const SubscriptionDetails = ({ id } ) => {
  return (
    <View>
      <Text>Subscription Details:{id}</Text>
      <Link href="/">
        <Text>Go Back</Text>
      </Link>
    </View>
  )
}

export default  SubscriptionDetails