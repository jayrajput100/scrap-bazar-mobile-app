/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */

import React,{Component} from 'react';

import {
  Platform,
  StyleSheet,
 
  StatusBar,Alert
} from 'react-native';
import Store from "react-native-fs-store";

import AnimatedSplash from "react-native-animated-splash-screen";
import {Image,Heading, View, Text, Center, NativeBaseProvider,Button,VStack  } from "native-base";
import { BaseTheme } from './src/theme';
import Swiper from 'react-native-swiper';
import Login from './src/screen/Login';
import Routes from './src/Routes';
import {Actions} from 'react-native-router-flux';
const AsyncStorage = new Store('default');
const styles = StyleSheet.create({
  wrapper: {},
  slide1: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  slide2: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  slide3: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  text: {
    color: '#44b31f',
    fontSize: 30,
    fontWeight: 'bold'
  }
})

class App extends Component 
{
  constructor() {
    super(); 
    this.state = 
    {
      isLoaded: false,
     'load':null,
      
    }
   

    setTimeout(
      () =>
        
          this.setState({
            isLoaded: true,
        
        }),
      3000
    );
}

async get_started()
{
    await AsyncStorage.setItem('start', '1');
    this.setState({load: true });
    console.log(this.state.load);
   
}





  async componentDidMount()
  {
    var value=await AsyncStorage.getItem('start');
    this.setState({load: value });
    console.log('start');
     
  }    
  render() 
  {
    return (
      <AnimatedSplash
      translucent={false}
      isLoaded={this.state.isLoaded}
      logoImage={require("./src/assets/logo_png.png")}
      backgroundColor={"#ffff"}
      logoHeight={550}
      logoWidth={350}
    > 
  
    <NativeBaseProvider theme={BaseTheme} >  
    {(this.state.load==null)?    
    <Center flex={1}> 
     
      <Swiper style={styles.wrapper}>
      <View style={styles.slide1}>
      <VStack  space={10} alignItems="center">    
      <Heading mb={4} style={styles.text}
      alignSelf={{
        base: "center",
        md: "flex-start",
      }}
    >
      Select scrap item for selling
    </Heading>  
      <Image
     source={require('./src/assets/step-1.png')}
      alt="Alternate Text"
      
    /> 
    </VStack>  
      </View>
      <View style={styles.slide2}>
      <VStack  space={10} alignItems="center"> 
      <Heading mb={4} style={styles.text}
      alignSelf={{
        base: "center",
        md: "flex-start",
      }}
    >
    Choose a date for scrap pickup
    </Heading>  
      <Image
     source={require('./src/assets/step-2.png')}
      alt="Alternate Text"
      
    /> 
    </VStack>  
      </View>
      <View style={styles.slide3}>
      
    
       <VStack  space={10} alignItems="center">
       <Heading mb={4} style={styles.text}
      alignSelf={{
        base: "center",
        md: "flex-start",
      }}
    >
      Pickup boys will arrive at your home
    </Heading>     
       <Image
     source={require('./src/assets/step-3.png')}
      alt="Alternate Text"
      
    />     
    <Button  size="lg" colorScheme="green"  onPress={() =>this.get_started()}>Get Started</Button> 
    </VStack > 
      </View>       
    </Swiper>
    </Center>    :  
           <Routes />
      
        }
    
    </NativeBaseProvider> 
    </AnimatedSplash>
    );
  }
}
export default App;
