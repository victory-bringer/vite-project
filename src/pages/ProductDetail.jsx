import React from "react";
import Layout from "../components/Layout.jsx";
import { useParams } from "react-router-dom";

const products = [
    {
        id: 1,
        name: "pupuk",
        image:"https://picsum.photos/seed/1/200/200", 
        description:"Produk pertama kita",
        price: 50000,

    },
    {
        id: 2,
        name: "panentas",
        image:"https://picsum.photos/seed/2/200/200", 
        description:"Produk kedua kita",
        price: 85000,

    },
    {
        id: 3,
        name: "BioFarm",
        image:"https://picsum.photos/seed/3/200/200", 
        description:"Produk ketiga kita",
        price: 400000,

    }
]

const ProductDetail = () => {
    const {id} = useParams();
    const product = products.find((p) => p.id == id);
    const addToCart = () => {
        alert('Product added to cart.')
    }

    return(
        <Layout>
            <div className="detail-wrapper">
                <img src={product.image} alt="Product Image" width={400} height={400}/>

                <div className="detail-info">
                    <h3>{product.name}</h3>
                    <p>{product.price}</p>
                    <p className={'desc'}>{product.description}</p>

                    <button onClick={addToCart} className={'btn btn-primary'}>add to cart</button>
                </div>

            </div>
        </Layout>
    );
};

export default ProductDetail;