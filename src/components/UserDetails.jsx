import React from 'react';
import {Link, useParams} from "react-router";

const UserDetails = () => {

    const params = useParams();

    return (
        <div style={{textAlign: "center"}}>
            <h1>User Details Page</h1>
            <h2>User ID is {params.id}</h2>
            <h3><Link to="/users">Back</Link></h3>
        </div>
    );
};

export default UserDetails;