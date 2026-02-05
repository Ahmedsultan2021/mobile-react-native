import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { colors } from '../Colors';
import ThemedView from '../components/ThemedView';
import ThemedText from '../components/ThemedText';

const contact = () => {

      const colorScheme = useColorScheme();
      const theme = colors[colorScheme];
  return (
    <ThemedView  style={styles.container}>
      <ThemedText style={styles.title}>contact</ThemedText>
      <Link href="/" style={styles.link}> 
      <ThemedText>Home</ThemedText>
        </Link>
    </ThemedView>
  )
}

export default contact

const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems: 'center',
        justifyContent: 'center'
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