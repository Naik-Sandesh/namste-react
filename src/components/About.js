import React from "react";
import User from "./User";
import UserClass from "./UserClass";

class About extends React.Component {
  constructor(props) {
    super(props);
    console.log("parent constructor");
  }

  componentDidMount() {
    console.log("parent did mount");
  }

  render() {
    console.log("parent render");
    return (
      <div>
        <h1>This is food delivery app</h1>
        <UserClass  />
      </div>
    );
  }
}

export default About;
