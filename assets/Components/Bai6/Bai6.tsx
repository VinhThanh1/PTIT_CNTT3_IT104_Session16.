import { Component } from 'react'

interface typeReact{
    text:string
    color:string
}
export default class Bai6 extends Component<object,typeReact> {
    constructor(props:object){
        super(props)
        this.state={
            text:'sang',
            color:'white',
        }
    }
    changeTheme=()=>{
        if(this.state.color=='white'){
            this.setState({text:'toi',color:'black'})
        }else{
             this.setState({text:'sang',color:'white'})
        }
    }
  render() {
    const backgroundColor=this.state.color
    const color=this.state.color==='black'?'white':'black'
    return (
      <div style={{backgroundColor,color, width: 300, height:'fitContent',padding:30}}>
        <h2>Che do {this.state.text} dang bat</h2>
        <button onClick={this.changeTheme}>Chuyen theme</button>
      </div>
    )
  }
}