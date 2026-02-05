import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { colors } from '../Colors';

const ThemedView = ({style,children,...props}) => {

        const colorScheme = useColorScheme();
            const theme = colors[colorScheme];
  return (
    <View style={[{backgroundColor: theme.background},style]} {...props} >
    {children}
    </View>
  )
}

export default ThemedView

const styles = StyleSheet.create({})