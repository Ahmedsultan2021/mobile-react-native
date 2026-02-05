import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { colors } from '../Colors';

const ThemedText = ({style,children,...props}) => {

            const colorScheme = useColorScheme();
                const theme = colors[colorScheme];
  return (
      <Text style={[style,{color:theme.text}]} {...props} >
        {children}
      </Text>
  )
}

export default ThemedText

const styles = StyleSheet.create({})