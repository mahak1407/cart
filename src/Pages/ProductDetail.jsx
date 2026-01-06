import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Api from "../Api";
import axios from "axios";

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true)

   

    useEffect(() => {
        const ProductData = async () => {
            try {
                const data = await Api(`https://fakestoreapi.com/products/${id}`);
                if (data) {
                    setProduct(data);
                    setLoading(false);
                }
            } catch (error) {
                setLoading(false);
                
                console.error("Error:", error);
            }
        };

        ProductData();
    }, [id]);

    return (
        <>
            {loading ? (
                <div className="text-6xl">loading</div>
            ) : (product ? (<div className="flex m-10 mt-30">
                <div className="w-300  bg-gray-100">
                    <img
                        className="mt-20 h-60 w-60 mb-26 ml-30"
                        src={product.image}
                        alt={product.title}
                    />
                </div>

                <div className="w-400 bg-gray-30 p-15">
                    <p className="text-2xl pt-3"> <strong>Description:</strong>{product.description}</p>
                    <p className="text-2xl pt-3"><strong>Title:</strong>{product.title}</p>
                    <p className="text-2xl pt-3"><strong>Category:</strong>{product.category}</p>
                    <p className="text-2xl pt-3"><strong>Price:</strong>{product.price}</p>
                    <p className="text-2xl pt-3"><strong>Rating:</strong>{product.rating.rate}</p>
                    <p className="text-2xl pt-3"><strong>Count:</strong>{product.rating.count}</p>

                </div>
            </div>) : (<p className="text-4xl text-center">Product not found.</p>))}
        </>
    );
};
export default ProductDetail








