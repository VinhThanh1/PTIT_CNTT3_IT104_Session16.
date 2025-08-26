import  { Component } from 'react'

type Btn = {
    color: string,
    backgroundColor: string,
    label: string,
}
type State = {
    array: Btn[],
}
export default class Bai3 extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            array: [
                {
                    color: "white",
                    label: " Primary",
                    backgroundColor:"blue",
                },
                {
                    color: "white",
                    label: "Danger",
                    backgroundColor:"red",
                    
                },
                {
                    color: "black",
                    label: "Yellow",
                    backgroundColor:"Yellow",
                },
            ]
        }
    }
    render() {
        return (
            <div>
                {this.state.array.map((item:Btn, index)=>(
                    <button key={index} style={{backgroundColor:item.backgroundColor, color:item.color}}>{item.label}</button>
                ))}
            </div>
        )
    }
}