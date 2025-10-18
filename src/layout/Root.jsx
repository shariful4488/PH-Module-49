import React from 'react';
import NavBar from '../components/Navbar/Navbar';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div>
             <NavBar></NavBar>
             <Outlet></Outlet>
        </div>
    );
};

export default Root;