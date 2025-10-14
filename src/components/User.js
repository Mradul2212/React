import { useEffect, useState } from "react";

const User = (props) => {
    // const [count] = useState(0);
    // const [count2] = useState(1);

    useEffect(() =>{
        const timer = setInterval(() => {
            console.log("Hy!!");
        }, 1000);

        return () => {
            clearInterval(timer);
            console.log("This function is called, when this component will unmount");
        };
        
    }, []);

    const {name, location} = props;
    return (
        <div className="user-card">
            <h2>Name: {name}</h2>
            <h3>Location: {location}</h3>
            <h4>Contact: @mradul2212</h4>
            {/* <h4>Count : {count}</h4> */}
            {/* <h4>Count2 : {count2}</h4> */}
        </div>
    )
}

export default User;