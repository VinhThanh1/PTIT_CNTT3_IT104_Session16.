import React, { Component } from "react";
import type { FormEvent } from "react";

interface typeState {
  name: string;
  email: string;
  age: number;
  error: string;
  check: boolean;
}
export default class Bai5 extends Component<object, typeState> {
  constructor(props: object) {
    super(props);
    this.state = {
      name: "",
      email: "",
      age: 0,
      error: "",
      check: false,
    };
  }
  handSubmit = (event: FormEvent) => {
    event.preventDefault();
    const { name, email, age } = this.state;
    if (!name || !email) {
      this.setState({ error: "Thong tin khong duoc de trong" });
    } else if (!email.includes("@")) {
      this.setState({ error: "Email khong hop le" });
    } else if (age < 0) {
      this.setState({ error: "Tuoi khong duoc am" });
    } else {
      this.setState({ check: true });
    }
  };
  handChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    this.setState((prev) => ({
      ...prev,
      [name]: name === "age" ? Number(value) : value,
    }));
  };
  handReset = () => {
    this.setState({
      name: "",
      email: "",
      age: 0,
      error: "",
      check: false,
    });
  };
  render() {
    return (
      <div>
        <form
          onSubmit={this.handSubmit}
          action=""
          style={{
            padding: 30,
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <h2>Nhap thong tin nguoi dung</h2>
          <input
            name="name"
            type="text"
            onChange={this.handChange}
            placeholder="Ho ten"
            value={this.state.name}
          />
          <input
            name="email"
            type="email"
            onChange={this.handChange}
            placeholder="Email"
            value={this.state.email}
          />
          <input
            name="age"
            type="number"
            onChange={this.handChange}
            placeholder="Tuoi"
            value={this.state.age}
          />
          <div style={{ display: "flex", justifyContent: "space-around" }}>
            <button
              style={{
                backgroundColor: "rgba(25,118,210,1",
                borderRadius: 8,
                color: "white",
              }}
              type="submit"
            >
              Gui
            </button>
            <button
              style={{
                backgroundColor: "rgba(25,118,210,1",
                borderRadius: 8,
                color: "white",
              }}
              onClick={this.handReset}
              type="button"
            >
              Xoa tat ca
            </button>
          </div>
          {this.state.error && (
            <p style={{ color: "red" }}>{this.state.error}</p>
          )}
        </form>
        {this.state.check && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
              backgroundColor: "rgba(224,247,250,1)",
              borderRadius: 8,
            }}
          >
            <h2>Thong tin da nhap</h2>
            <p>Ho ten: {this.state.name}</p>
            <p>Email: {this.state.email}</p>
            <p>Tuoi: {this.state.age}</p>
          </div>
        )}
      </div>
    );
  }
}