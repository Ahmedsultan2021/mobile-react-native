import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'

const login = () => {
  return (
    <ThemedView style={styles.container} >
      <ThemedText>login</ThemedText>
    </ThemedView>
  )
}

export default login

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    },
})