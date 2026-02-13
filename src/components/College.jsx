import React from 'react';
import {NavLink} from "react-router";
import {Outlet} from "react-router/internal/react-server-client";

const College = (props) => {
    return (
        <>
            <div className="college" style={{textAlign: "center"}}>
                <NavLink to="/"><h1>College Page</h1></NavLink>
                <NavLink className="link" to=''>Students</NavLink>
                <NavLink className="link" to='department'>Departments</NavLink>
                <NavLink className="link" to='details'>College Details</NavLink>
                <Outlet/>
            </div>
        </>
    )
}

export default College;