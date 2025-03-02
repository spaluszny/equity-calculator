"use client";

import { Component } from "react";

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
    this.setState({ step: step - 1 });
  };
}
