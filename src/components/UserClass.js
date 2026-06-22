import React from "react";
class UserClass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
        userInfo:{
            name: "dummy",
            phone: ""
        }
    };

    //console.log(this.props.name + "child constructor");
  }

  async componentDidMount() {

    const data = await fetch("https://dummyjson.com/users")

    const json = await data.json()
    console.log("sandy",json.users[1])

    this.setState({
        userInfo: json.users[1]
    })

    console.log("child mount");
    console.log(this.state.userInfo)
  }

  componentDidUpdate(){
    console.log("component did update")
  }

  componentWillUnmount(){
    console.log("component unmount")
  }

  render() {
    console.log("sandesh", this.state.userInfo)
    const { firstName, phone, img} = this.state.userInfo;

    
    console.log(this.props.name + "child render");
    return (
      <div className="user-card">
        <img src = "image" />
        <h2>Name: {firstName}</h2>
        <h3>Contact: {phone}</h3>
      </div>
    );
  }
}

export default UserClass;
