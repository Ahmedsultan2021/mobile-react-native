import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { colors } from '../Colors';

const About = () => {


    const colorScheme = useColorScheme();
        const theme = colors[colorScheme];
        
  return (
    <View style={[styles.container,{backgroundColor:theme.background}]}>
      <Text style={{color:theme.text}} >About page</Text>
      <Link href="/" style={[styles.link,{color:theme.text}]} > Home </Link>
    </View>
  )
}

export default About

const styles = StyleSheet.create({
       container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    },
    title:{
        fontWeight: 'bold',
        fontSize: 20
    },
     link:{
      marginVertical: 10,
      borderBottomWidth:1
    }
})