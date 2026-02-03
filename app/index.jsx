import { StyleSheet, Text, View ,Image} from 'react-native'
import React from 'react'
import Icon from '../assets/img/comic.png'
import { Link } from 'expo-router'
const index = () => {
  return (
    <View style={styles.container} > 
    <Image  source={Icon} style={{width:90,height:90,marginVertical:30}} />
      <Text style={styles.title}>Welcome to App</Text>
      <Text style={{marginBottom:30,marginTop:10}}>this is the best app ever</Text>
      <View style={styles.card} > 
        <Text>this is my card</Text>
      </View>
      <Link style={styles.link} href='/about' >About</Link>
      <Link style={styles.link} href='/contact' >Contact</Link>
    </View>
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
    card:{
        backgroundColor: '#eee',
        padding:30,
        borderRadius: 5,
        boxShadow: '5px 5px rgba(0,0,0,0.1)'
    },
    link:{
      marginVertical: 10,
      borderBottomWidth:1
    }
})