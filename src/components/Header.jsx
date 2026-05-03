import React from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
    return (
        <header>
            <div>
                <span>Online Shop</span>


            </div>

                <nav>
                    <NavLink to={'/'}>Home</NavLink>
                    <NavLink to={'/products'}>Products</NavLink>
                    <NavLink to={'/cart'}>Cart</NavLink>

                </nav>

    
        </header>
    );
};

export default Header;