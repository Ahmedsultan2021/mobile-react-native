import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Slot, Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { colors } from '../Colors'

const _layout = () => {

    const colorScheme = useColorScheme();
    const theme = colors[colorScheme];
    

  return (
    <>
    <StatusBar value="auto" />
        <Stack screenOptions={{
            headerStyle:{
                backgroundColor: theme.navBackground
            },
            headerTintColor: theme.text

        }} > 
            <Stack.Screen name='index' options={{title: 'Home'}} />
            <Stack.Screen name='contact' options={{title: 'Contact'}} />
            <Stack.Screen name='about' options={{title: 'About'}} />
        </Stack>
    </>
  )
}

export default _layout

const styles = StyleSheet.create({
       container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    },
})