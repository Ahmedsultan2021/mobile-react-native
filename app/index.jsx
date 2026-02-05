import { StyleSheet, Text, View ,Image} from 'react-native'
import React from 'react'
import Icon from '../assets/img/comic.png'
import { Link } from 'expo-router'
import ThemedView from '../components/ThemedView'
import ThemedText from '../components/ThemedText'
import ThemedCard from '../components/ThemedCard'
const index = () => {
  return (
    <ThemedView style={styles.container} > 
    <Image  source={Icon} style={{width:90,height:90,marginVertical:30}} />
      <ThemedText style={styles.title}>Welcome to App</ThemedText>
      <ThemedText style={{marginBottom:30,marginTop:10}}>this is the best app ever</ThemedText>
      <ThemedCard  > 
        <ThemedText>this is my card</ThemedText>
      </ThemedCard>
      <Link style={styles.link} href='/login' >
      <ThemedText> Login </ThemedText>
      </Link>
      <Link style={styles.link} href='/register' >
      <ThemedText>register</ThemedText>
      </Link>
    </ThemedView>
  )
}

export default index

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