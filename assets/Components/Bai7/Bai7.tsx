import { Component } from "react";
import Bai7_child from "./Bai7_child";
import Bai7_childCart from "./Bai7_childCart";
import { FaShoppingCart } from "react-icons/fa";

export default class Bai7 extends Component {
  state = {
    check: false,
  };
  cartClick = () => {
    this.setState({ check: !this.state.check });
  };
  render() {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          width: 750,
          position: "relative",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(251,146,60,1",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 10,
          }}
        >
          <div style={{ display: "flex", gap: 10, color: "white" }}>
            <span>Trang chu</span>
            <span>Danh sach san pham</span>
          </div>
          <div style={{ display: "flex", gap: 5 }}>
            <FaShoppingCart
              {...({ onClick: this.cartClick } as any)}
              style={{ fontSize: "24px", color: "white" }}
            />
            <div
              style={{
                backgroundColor: "red",
                color: "white",
                width: 20,
                height: 20,
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              3
            </div>
          </div>
        </div>
        <Bai7_child />
        {this.state.check && <Bai7_childCart />}
      </div>
    );
  }
}
