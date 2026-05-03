import React, { Fragment } from 'react';
import Header from './Header';
import Footer from './Footer';


const Layout = ({children}) => {
    return (
        
        <Fragment>
            {/* HEADER */}
            <Header/>

            {/* MAIN CONTENT */}
            <main>
                {children}
            </main>

            {/* FOOTER */}
            <Footer/>
        </Fragment>

        
    );
};

export default Layout;