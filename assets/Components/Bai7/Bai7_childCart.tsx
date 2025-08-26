import { Component } from "react";
import { Trash } from "phosphor-react";
import ss1 from "../assets/samsung1.jpg";
import ip1 from "../assets/iphone1.jpg";
import ss2 from "../assets/samsung2.jpg";
export default class Bai7_childCart extends Component {
  render() {
    const list = [
      {
        img: ss1,
        name: "Dien thoai Samsung Galaxy",
      },
      {
        img: ip1,
        name: "Dien thoai Iphone14 Promax",
      },
      {
        img: ss2,
        name: "Dien thoai Samsung Galaxy",
      },
    ];
    return (
      <div
        style={{
          backgroundColor: "black",
          color: "white",
          width: 300,
          fontSize: 12,
          padding:20,
          height:'fitContent',
          borderRadius:5,
          position:'absolute',
          top:40,
          right:30
       }}
      >
        <h2>Cart</h2>
        <hr />
        <div>
          {list.map((val) => {
            return (
              <div
                style={{
                  display: "flex",
                  gap: 5,
                  alignItems:'center'
                }}
              >
                <img
                  style={{
                    width: 50,
                    borderRadius: "50%",
                  }}
                  src={val.img}
                  alt=""
                />
                <span>{val.name}</span>
                <button
                  style={{
                    backgroundColor: "black",
                    border: "1px solid white",
                    color: "white",
                    width:'fitContent',
                    height:'fitContent'
                  }}
                >
                  +
                </button>
                <span>1</span>
                <button
                  style={{
                    backgroundColor: "black",
                    border: "1px solid white",
                    color: "white",
                  }}
                >
                  -
                </button>
                <Trash size={15} color="white" />
              </div>
            );
          })}
        </div>
        <hr />
        <p>Tong tien: 61.500.000 d</p>
      </div>
    );
  }
}
