import React from 'react';
import {
  VStack,
  Button,
  FormControl,
  Input,
  NativeBaseProvider,
  Center,
  HStack,
  useToast,
  Image
} from 'native-base';
import {
  Platform,
  StyleSheet,
 
  StatusBar,Alert
} from 'react-native';
import FetchAPI from '../components/FetchAPI';
import Config from '../config/Constant';
import { Actions } from 'react-native-router-flux';
import Store from "react-native-fs-store";
const AsyncStorage = new Store('default');
function BuildingAFormExample() 
{
  const [formData, setData] = React.useState({});
  const [errors, setErrors] = React.useState({});
  const [bt, setBt] = React.useState(false);
  const toast = useToast()
  const validate = () => 
  {
    if (formData.number === undefined) 
    {
      setErrors({
        ...errors,
        number: 'Mobile Number is required !',
      });
      return false;
    } 
    else if (formData.number.length < 10) 
    {
      setErrors({
        ...errors,
        number: 'Mobile Number is too short !',
      });
      return false;
    }
    return true;
  };
  
  const onSubmit = () => 
  {
    // validate() ? console.log('Submitted') : console.log('Validation Failed');

    if(validate())
    {
        const params={
            mobile_number:formData.number
         };
         setBt(true);
        //  console.log(params);
         const body=this._FetchAPI.JSONgenerate(params,'admin/login_code'); 
        
          body.then((response) => response.json())
              .then((responseJson) => 
              {
        
                // Showing response message coming from server after inserting records.
                //var strData = responseJson.toString();
                //console.log(Object.values(responseJson)[0]);
               
                if(Object.values(responseJson)[1]=="success")
                {
                  toast.show({
                    title: Object.values(responseJson)[0],
                    status: "success",
                    description: "",
                  })
                   AsyncStorage.setItem('user', Object.values(responseJson)[2]);
                  Actions.otp({otp: Object.values(responseJson)[3],user_id:Object.values(responseJson)[2]});
                  setBt(false);   
                }
                else
                {
                  toast.show({
                    title: Object.values(responseJson)[0],
                    status: "error",
                    description: "",
                  })
                }
               
               
              }).catch((error) => 
              {
               
                console.log(error);
               
              });
    
    }
    else
    {
        console.log('Validation Failed');
    }
  };

  return (
    <VStack width="90%" mx={3} safeAreaBottom>
      <Image 
        style={styles.tinyLogo}
        source={require("../../src/assets/logo_png.png")}
        alt="Alternate Text"
        resizeMode={"contain"}
      />

      <FormControl isRequired isInvalid={'number' in errors}>
        <FormControl.Label _text={{bold: true}}>Mobile Number</FormControl.Label>
        <Input
          placeholder="+91 Enter Your Mobile Number"
          keyboardType="numeric"
          maxLength={10}
          onChangeText={(value) => setData({ ...formData, number: value })}
        />
        {'number' in errors ?
        <FormControl.ErrorMessage _text={{fontSize: 'xs', color: 'error.500', fontWeight: 500}}> Mobile Number should contain 10 Numbers.</FormControl.ErrorMessage>
:

        <FormControl.HelperText _text={{fontSize: 'xs'}}>
          Mobile Number should contain 10 Numbers.
        </FormControl.HelperText>
        }
      </FormControl>
     
      <Button  safeAreaBottom onPress={onSubmit} mt={15} colorScheme="green" isLoading={bt} >

      Submit
    </Button>
    
    </VStack>
      
  );
}
export default function () 
{
  
  return (
    <NativeBaseProvider>
    <Center flex={1}>
      <BuildingAFormExample />
      <FetchAPI ref={ref => (this._FetchAPI = ref)} />
      </Center>
    </NativeBaseProvider>
  );
}
const styles = StyleSheet.create({
  
  tinyLogo: {
    width: 550,
    height: 150,
  },
 
});