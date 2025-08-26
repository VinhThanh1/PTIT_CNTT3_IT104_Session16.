import { Component } from "react"

export default class Bai2 extends Component {
  state = {
    isLoggedIn: false
  }

  toggleLogin = () => {
    this.setState({ isLoggedIn: !this.state.isLoggedIn })
  }

  render() {
    return (
      <div>
        <h2>Trạng thái đăng nhập</h2>

        {this.state.isLoggedIn ? (<p>Xin chào, User!</p>) : (<p>Vui lòng đăng nhập để tiếp tục.</p>)}

        <button onClick={this.toggleLogin}> {this.state.isLoggedIn ? "Đăng xuất" : "Đăng nhập"} </button>
      </div>
    )
  }
}
