import User from "./User";
import UserClass from "./UserClass";
import { Component } from "react";
import UserContext from "../utils/UserContext";

class About extends Component {
  constructor(props) {
    super(props);

    // console.log("parent constructor");
  }

  componentDidMount() {
    // console.log("parent component did mount");
  }

  render() {
    // console.log("parent render");

    return (
      <div className="about">
        <h1>About Us Page</h1>
        <div className="font-bold text-xl">
          <span>LoggedIn User: </span>
          <UserContext.Consumer>
            {({ loggedInUser }) => <span>{loggedInUser}</span>}
          </UserContext.Consumer>
        </div>
        <h2>This is Namaste React Series</h2>
        <User name={"Mradul Tiwari (Functional comp)"} location={"Kanpur"} />
        {/* <UserClass name={"first(Class-based comp)"} location={"Kanpur"}/> */}
        {/* <UserClass name={"second(Class-based comp)"} location={"Kanpur"}/> */}
      </div>
    );
  }
}

export default About;
