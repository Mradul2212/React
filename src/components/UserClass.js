import React from "react";

class UserClass extends React.Component {
  constructor(props){
    super(props);
    this.state = {
      count: 0,
      count2: 2,
      userInfo: {
        name : "Dummy",
        location : "Earth",
      },
    }

    // console.log(this.props.name + " child constructor");
  }

  async componentDidMount(){
    // console.log(this.props.name + " child component did mount");

    const response = await fetch("https://api.github.com/users/mradul2212");
    const json = await response.json();

    this.setState({
      userInfo: json,
    })

    this.timer = setInterval(() => {
      console.log("Hy!!");
    }, 1000);
  }

  componentDidUpdate(){
    // console.log("component did update");
  }

  componentWillUnmount(){
    clearInterval(this.timer);
    console.log("component will unmount");
  }
  
  render() {
    // console.log(this.props.name + " child render");

    // const {name, location} = this.props;
    const {name, location} = this.state.userInfo;
    const {count, count2} = this.state;
    return (
      <div className="user-card">
        <h2>Name: {name}</h2>
        <h3>Location: {location}</h3>
        <h4>Contact: @mradul2212</h4>
        <h4>Count: {count}</h4>
        {/* <h4>Count2: {count2}</h4> */}
        <button onClick={() => {
          this.setState({
            count: count+1,
            // count2: count2+2,
          })
        }}>Count Increase</button>
      </div>
    );
  }
}

export default UserClass;