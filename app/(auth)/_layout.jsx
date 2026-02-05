import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { StatusBar } from 'expo-status-bar'
import { Stack } from 'expo-router'
import { colors } from '../../Colors'

const _layout = () => {

    
        const colorScheme = useColorScheme();
        const theme = colors[colorScheme];
        
  return (
   <>
       <StatusBar style="auto" />
       <Stack 
       screenOptions={{
            headerStyle:{
                backgroundColor: theme.navBackground
            },
            headerTintColor: theme.text,

        }} 
          />
   
   </>
  )
}

export default _layout

const styles = StyleSheet.create({})