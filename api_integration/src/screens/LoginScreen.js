import { View, Text, TextInput, Touchable,StyleSheet, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import GoggleIcon from '../assets/google.png'
import FacebookIcon from '../assets/facebook.png'
import AppleIcon from '../assets/apple.png'
import Button from '../components/Button'

const LoginScreen = () => {
    return (
    <SafeAreaProvider style={{flex: 1}}>    
    <ScrollView style = {{alignItems: 'center', flex: 1}} contentContainerStyle={{alignItems: 'center', flexGrow: 1, justifyContent: 'center'}}>
      <Text style = {styles.loginText}>LoginScreen</Text>
      <Text>Welcome Back!</Text>
      <View style = {{marginTop: 20, width: '100%', alignItems: 'center'
      }}>
        <TextInput placeholder='Enter Email' style={styles.inputField} inputMode='text' keyboardType='email-address' autoCapitalize='none'/>
        <TextInput placeholder='Enter Password' style={styles.inputField} inputMode='text' secureTextEntry={true} />
      </View>
      <View style = {{marginTop: 20, width: '100%', alignItems: 'center'
      }}>
        <TouchableOpacity style = {{paddingHorizontal:20, paddingVertical:10, backgroundColor: '#007bff', borderRadius: 5}}>
          <Text style = {{color: '#ffff'}}>Forgot your password?</Text>
        </TouchableOpacity>
      </View>
      <Button label={'SignIn'} />
            <Button label={'Create Account'} style = {{backgroundColor:'white'}} variant='secondary' />
            <View style = {{marginTop: 20, width: '100%', alignItems: 'center'}}>
              <Text>Or continue with</Text>
                <View style = {{flexDirection: 'row', marginTop: 20}}>
                    <Button style={{width:60,backgroundColor: '#3b5998'}}><Image source={GoogleIcon} /></Button>
                    <Button style={{width:60,backgroundColor: '#3b5998'}}><Image source={FacebookIcon} /></Button>
                    <Button style={{width:60,backgroundColor: '#3b5998'}}><Image source={AppleIcon} /></Button>
                </View>
            </View>
          </ScrollView>
        </SafeAreaProvider>
      )
    }

export default LoginScreen

const styles = StyleSheet.create({
    loginText: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',   
        backgroundColor: '#f0f0f0', 
    },
    inputField: {
        borderWidth: 1,
        width: '90%',
        padding: 10,
        marginBottom: 10,
}

})