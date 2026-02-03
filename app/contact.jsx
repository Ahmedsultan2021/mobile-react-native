import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { colors } from '../Colors';

const contact = () => {

      const colorScheme = useColorScheme();
            const theme = colors[colorScheme];
  return (
    <View style={[styles.container,{backgroundColor:theme.background}]}>
      <Text style={[styles.title,{color:theme.text}]}>contact</Text>
      <Link href="/" style={[styles.link,{color:theme.text}]}> Home  </Link>
    </View>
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