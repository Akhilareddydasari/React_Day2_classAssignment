import React, { Component } from 'react'

export default class ClassState extends Component {

    state = {
        userName:"Peter",
        userPlace:"NewYork"
    }
  render() {
    return (
      <div>
        <h2>
           CLASS COMPONENT:  {this.state.userName},{this.state.userPlace}
        </h2>
      </div>
    )
  }
}