import React,{Component} from 'react';
import {
  VStack,
  Button,
  FormControl,
  Input,
  NativeBaseProvider,
  Center,
  HStack,
  useToast,
  Heading,Image
} from 'native-base';
import { BaseTheme } from '../../src/theme';
import FetchAPI from '../components/FetchAPI';
import Config from '../config/Constant';
import { Actions } from 'react-native-router-flux';
import Store from "react-native-fs-store";
import OTPInputView from '@twotalltotems/react-native-otp-input'
import { Alert,Keyboard,StyleSheet } from 'react-native';

const AsyncStorage = new Store('default');

const styles = StyleSheet.create({
  borderStyleBase: {
    width: 30,
    height: 45
  },

  borderStyleHighLighted: {
    borderColor: "grey",
  },

  underlineStyleBase: {
    width: 50,
    height: 45,
    borderWidth: 0,
    borderBottomWidth: 1,
    color: 'green',
    borderColor: "grey",
    fontSize: 20,
    fontWeight : 'bold' 
  },

  underlineStyleHighLighted: {
   
    color: 'green',
    fontSize: 20,
    fontWeight : 'bold' ,
    borderColor: "grey",
   
  },
  tinyLogo: {
    width: 550,
    height: 150,
  },
});

export default class Otp extends Component 
{
    constructor(props) 
    {
        super(props); 
        this.state = 
        {
          'user_id':this.props.user_id,
          'otp':this.props.otp,
           bt:false
         
        }
        
    }
   
  
    
    verify_otp=()=>
    {
      //Alert.alert(this.state.otp)
    

      if(this.state.otp<4)
      {
        
        Alert.alert("OTP Should contain 4 digits !");
        return false;
      }
     else
     { 
      const params={
        otp:this.state.otp,
        user_id:this.state.user_id
     };
      this.setState({'bt':true});
        console.log(params);
      const body=this._FetchAPI.JSONgenerate(params,'admin/verify_otp'); 
      
        body.then((response) => response.json())
            .then((responseJson) => 
            {
              
               // Alert.alert(Object.values(responseJson)[0]);
               if(Object.values(responseJson)[1]=="success")
                {
                  Alert.alert(Object.values(responseJson)[0]);
                  //
                  this.setState({'bt':false});
                  AsyncStorage.setItem('user_verify', Object.values(responseJson)[2]);
                  console.log(Object.values(responseJson)[2]);
                  Actions.dashboard();  

                }
                else
                {
                  Alert.alert(Object.values(responseJson)[0]);
                }  
              
              //}  

            }).catch((error) => 
            {
            
              console.log(error);
            
            });  

      }
  } 
 
    render() 
    {
        return (   
        <NativeBaseProvider  >
          <Center flex={1}> 
          
          <Image 
          style={styles.tinyLogo}
          source={require("../../src/assets/logo_png.png")}
          alt="Alternate Text"
          resizeMode={"contain"}
        />
          <OTPInputView
                  style={{width: '90%', height: 200}}
                  pinCount={4}
                  // code={this.state.code} //You can supply this prop or not. The component will be used as a controlled / uncontrolled component respectively.
                  // onCodeChanged = {code => { this.setState({code})}}
                  autoFocusOnLoad
                  codeInputFieldStyle={styles.underlineStyleBase}
                  codeInputHighlightStyle={styles.underlineStyleHighLighted}
                  code = {this.state.otp}
                  onCodeFilled = {(code) => 
                    {
                    this.setState({'otp':code})
                   }}
                  onCodeChanged = {(code) => 
                    {
                    this.setState({'otp':code})
                   }}
              />
              <VStack width="90%" mx={3}>
              <Button  safeAreaBottom mt={15} colorScheme="green" isLoading={this.state.bt}  size="lg" onPress={this.verify_otp}>
              Verify OTP </Button>
              </VStack>   
          </Center>
          <FetchAPI ref={ref => (this._FetchAPI = ref)} />
        </NativeBaseProvider>
        )       
    }    
}        
