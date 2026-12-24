import React from 'react';
import Config from '../config/Constant';

export default class FetchAPI extends React.Component {
  constructor(props) {
    super(props);
    const APIHeaders = new Headers({
      "Content-Type": "application/json",
      Accept: "application/json"
    });

    this.JSONgenerate = this.JSONgenerate.bind(this);
  }



  JSONgenerate(params, url) {
    //var str=params.split(",");

    const data = {
      method: Config.APIMethod,
      
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(params),

    };
    console.log(data);
    return fetch(Config.BACKEND_SERVER_PATH + url,
      data);
  }

  render() {
    return null
  }


}