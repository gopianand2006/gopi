import React, { Component } from 'react'

export default class States extends Component {
    state={count:0}

    // componentDidMount(){
    //     setInterval(()=>{
    //         console.log("hello")
    //     }, 5000)
    // }

    componentDidUpdate(){
        console.log("component updated")
        
    }

    componentWillUnmount(){
      console.log("component unmounted")    
    }
    increment=()=>{
        this.setState({count:this.state.count+1})
    }

  render() {
    return (
      <div>
        <h1>Count:{this.state.count}</h1>
        <button onClick={this.increment}>increment</button>
      </div>
    )
  }
}
