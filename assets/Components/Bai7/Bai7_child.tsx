import { Component } from "react";
import { FaShoppingCart } from "react-icons/fa";
import ip1 from '../assets/iphone1.jpg'
import ip2 from '../assets/iphone2.jpg'
import ss1 from '../assets/samsung1.jpg'
import ss2 from '../assets/samsung2.jpg'
import ss3 from '../assets/samsung3.jpg'
import ss4 from '../assets/samsung4.jpg'
import op1 from '../assets/oppo1.jpg'
import op2 from '../assets/oppo2.jpg'
interface typeState {
  list: List[];
}
interface List {
  img: string;
  name:string;
  price:number;

}
export default class Bai7_child extends Component<object, typeState> {
    constructor(props:object){
        super(props)

        this.state={
            list:[
                {
                    img:ss1,
                    name:'Dien thoai Samsung Galaxy',
                    price:20000000
                },
                {
                    img:ip1,
                    name:'Dien thoai Iphone14 Promax',
                    price:20500000
                },
                {
                    img:ss2,
                    name:'Dien thoai Samsung Galaxy',
                    price:21000000
                },
                {
                    img:ip2,
                    name:'Dien thoai Iphone 11',
                    price:21500000
                },
                {
                    img:ss3,
                    name:'Dien thoai Samsung Galaxy',
                    price:22000000
                },
                {
                    img:ss4,
                    name:'Dien thoai Samsung Galaxy',
                    price:22500000
                },
                {
                    img:op1,
                    name:'Dien thoai Oppo A9',
                    price:23000000
                },
                {
                    img:op2,
                    name:'Dien thoai Oppo V5',
                    price:23500000
                },
            ]
        }
    }
  render() {
    return <div
    style={{
        width:750,
        display:'flex',
        gap:20,
        flexWrap:'wrap',
        
    }}
    >
        {this.state.list.map(val=>{
            return(
                <div style={{
                    boxShadow:'0 0 4px rgba(220, 221, 226, 1)',
                    width:150,
                    display:'flex',
                    flexDirection:'column',
                    alignItems:'center',
                    borderRadius:5,
                    justifyContent:'center',
                    fontSize:10,
                    padding:10
                }}>
                    <img 
                    style={{
                        width:85,
                        height:100
                    }}
                    src={val.img} alt="" />
                    <b>{val.name}</b>
                    <p>{val.price} d</p>
                    <button
                    style={{
                        backgroundColor:'rgba(59,130,246,1)',
                        color:'white',
                        display:'flex',
                        justifyContent:'center',
                        alignItems:'center',
                        gap:5,
                        borderRadius:5
                    }}
                    >
                         <FaShoppingCart size={10} color="white" />
                         Them vao gio hang
                    </button>
                </div>
            )
        })}
    </div>;
  }
}
