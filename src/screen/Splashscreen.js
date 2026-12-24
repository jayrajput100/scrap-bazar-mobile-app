import React,{Component} from 'react';
import {
    Platform,
    StyleSheet,
   
    StatusBar,Alert
  } from 'react-native';
import FetchAPI from '../components/FetchAPI';
import Config from '../config/Constant';
import Store from "react-native-fs-store";
import AnimatedSplash from "react-native-animated-splash-screen";
import {Image,Heading, View, Text, Center, NativeBaseProvider,Button,VStack  } from "native-base";
import { BaseTheme } from '../../src/theme';
import Swiper from 'react-native-swiper';
const AsyncStorage = new Store('default');
import {Actions} from 'react-native-router-flux';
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
  
class Splashscreen extends Component 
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
    get_started()
    {
      AsyncStorage.setItem('start', '1');
      Actions.login()
    }
      async componentDidMount()
      {
          var value=await AsyncStorage.getItem('start');
          this.setState({load: value });
          //AsyncStorage.clear();
          //console.log(this.state.load);
      } 
    render() 
    {
        return (   
            <AnimatedSplash
            translucent={false}
            isLoaded={this.state.isLoaded}
            logoImage={require("../../src/assets/logo_png.png")}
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
            source={require('../../src/assets/step-1.png')}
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
            source={require('../../src/assets/step-2.png')}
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
            source={require('../../src/assets/step-3.png')}
            alt="Alternate Text"
            
            />     
            <Button  size="lg" colorScheme="green"  onPress={() =>this.get_started()}>Get Started</Button> 
            </VStack > 
            </View>       
            </Swiper>
            </Center>    :  
                null
            
              }
            
            </NativeBaseProvider> 
            </AnimatedSplash>
        )       
    }    
}        