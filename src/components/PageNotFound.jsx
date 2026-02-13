import React from 'react';
import {Link} from "react-router";

const PageNotFound = () => {
    return (
        <div style={{textAlign:"center"}}>
            <h1>Page Not Found</h1>
            <Link to="/"><h2>Go to Home Page</h2></Link>
            <img style={{width:"60%"}} src="https://admiral.digital/wp-content/uploads/2023/08/404_page-not-found.png" alt="" />
        </div>
    );
};

export default PageNotFound;