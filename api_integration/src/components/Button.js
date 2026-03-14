import { View, Text, StyleSheet, 
    // Button as UIButton
Pressable } from 'react-native'
import React from 'react'

const Button = ({label, style, onPress, variant="primary", children}) => {
  return (
    //   <UIButton title={label} style={[styles.button,style]}></UIButton>
    <Pressable onPress={onPress} style={({pressed})=>[styles.button,style, pressed?{opacity: 0.8}:{opacity: 1}]}>
      {!children &&  <Text style={[styles.text,variant !== 'primary'?{color: 'black'}:{}]}>{label}</Text>}
      {children}
    </Pressable>
  )
}

export default Button

const styles = StyleSheet.create({
    button:{
        backgroundColor: '#007bff',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 5,
        width: '90%',
        alignItems: 'center',

    },
    text:{
        color: '#fff',
    }
})