import { useRouteError } from "react-router";

const Error = () => {
    // useRouteError() - returns an object which contains all thrown errors captured by react-router
    const err = useRouteError();
    console.log(err);
    
    return (
        <div className="error">
            <h1>Oops! </h1>
            <h2>Something went wrong</h2>
            <h2>{err.status} : {err.statusText}</h2>
        </div>
    )
}

export default Error;