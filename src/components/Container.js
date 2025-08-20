import React, { Component } from 'react'
import ChildClass from './ChildClass';
import Child from './Child';

export default class Container extends Component {
     constructor(props){
        super(props);
        this.state = {show:true};
    }

    delHeader = () => {
        this.setState({show:false})
    }
  render() {
    let myheader;
    if(this.state.show){
        myheader = <Child />
    }
    return (
      <div>
        {myheader}
        <button type='button' onClick={this.delHeader}>Delete Header</button>
      </div>
    )
  }
}