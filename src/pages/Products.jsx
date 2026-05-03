import React from 'react';
import { NavLink } from 'react-router-dom';
import Layout from '../components/Layout.jsx';


const products = [
    {
        id: 1,
        name: "pupuk",
        image:"https://picsum.photos/seed/1/200/200", 
        price: 50000,

    },
    {
        id: 2,
        name: "panentas",
        image:"https://picsum.photos/seed/2/200/200", 
        price: 85000,

    },
    {
        id: 3,
        name: "BioFarm",
        image:"https://picsum.photos/seed/3/200/200", 
        price: 400000,

    }
];

const Products = () => {
    return (
        <Layout>
            <div className={'products-wrapper'}>
                {
                products.map((product) => {
                    return(
                        <div className={'product-card'} key={product.id}>
                            <img src={product.image} alt="Product Image"/>
                            <div className="product-info">
                                <h3 className={'product-name'}>{product.name}</h3>
                                <p className={'product-price'}>{product.price}</p>
                                <NavLink className={'btn btn-primary'} to={'/products/' + product.id}>Lihat Detail</NavLink>
                            </div>
                        </div>
                    )
                })
        
                }
            </div>
        </Layout>
        
    );
};

export default Products;