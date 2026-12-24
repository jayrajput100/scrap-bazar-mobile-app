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
export default function () 
{
    return (
        <NativeBaseProvider>
        <Center flex={1}>
         
          <FetchAPI ref={ref => (this._FetchAPI = ref)} />
          </Center>
        </NativeBaseProvider>
      );
}  