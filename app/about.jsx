import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { colors } from '../Colors';
import ThemedView from '../components/ThemedView';
import ThemedText from '../components/ThemedText';

const About = () => {


    const colorScheme = useColorScheme();
        const theme = colors[colorScheme];
        
  return (
    <ThemedView style={styles.container}>
      <ThemedText >About page</ThemedText>
      <Link href="/" style={styles.link} > 
        <ThemedText> Home </ThemedText>
       </Link>
    </ThemedView>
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