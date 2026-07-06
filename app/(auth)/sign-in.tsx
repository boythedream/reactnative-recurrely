import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const SignIn = () => {
    return (
        <View>
            <Text>SignIn</Text>
            <Link href="/(auth)/sign-in" className="text-blue-500 underline">
              Create an account
            </Link>
        </View>
    )
}

export default SignIn