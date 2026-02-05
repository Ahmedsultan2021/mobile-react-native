import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'

const register = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedText>register</ThemedText>
    </ThemedView>
  )
}

export default register

const styles = StyleSheet.create({
   container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    },
})