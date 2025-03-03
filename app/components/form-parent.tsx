"use client";

import { Component } from "react";
import Form2 from './form-2'
import CalculatorForm from './form-1'

export default class formStart extends Component {
  state = {
    step: 1,
    income: "",
    strike: "",
    shares: "",
  };

  prevStep = () => {
    const { step } = this.state;
    this.setState({ step: step - 1 });
  };

  nextStep = () => {
    const { step } = this.state;
    this.setState({ step: step + 1 });
  };

  handleChange = input => e => {
    this.setState({ [input]: e.target.value });
  }

  render() {
    
    const { step } = this.state;
    const { income, strike, shares} = this.state;
    const values = { income, strike, shares };
    

    switch(step){
      case 1:
        return (
          <CalculatorForm
            nextStep={this.nextStep}
            handleChange={this.handleChange}
            values = {values}
          />
        )
        case 2:
          return (
            <Form2
              nextStep={this.nextStep}
              previousStep={this.nextStep}
              handleChange={this.handleChange}
              values = {values}
            />
          )
          default:
    }
   
  }





}
