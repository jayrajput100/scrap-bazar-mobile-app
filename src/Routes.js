import React,{Component} from 'react';
import {
  Platform,
  StyleSheet,
 
  StatusBar,Alert
} from 'react-native';
import {Router,Stack, Scene,Actions} from 'react-native-router-flux';
import Store from "react-native-fs-store";
import Login from './screen/Login';
import Otp from './screen/Otp';
import Dashboard from './screen/Dashboard';

const AsyncStorage = new Store('default');
export default class Routes extends Component 
{
    constructor(props) 
    {
        super(props);
        this.state={
          title:this.props.title
        }
    }
componentDidMount()
{
    this._loadIntialState().done();
}
_loadIntialState = async()=>
{
    
    var value=await AsyncStorage.getItem('user');
   
    if(value!==null)
    {
      //AsyncStorage.clearItem('user')
    }
}
   
    
    
    render() 	
    {
      return (
        <Router>
		     <Stack key="root">
           
             <Scene key="login" initial={true} component={Login} hideNavBar={true}  onEnter={() => {
                // ONLY enter here once
                console.log('onEnter');
                return AsyncStorage.getItem('user');
            }}
            success="dashboard"/>
             <Scene key="otp" component={Otp} title="OTP"  back={true}/>
             <Scene key="dashboard" component={Dashboard} title="Dashboard"  />
          </Stack>
        </Router> 
      ); 
    }       
}    
