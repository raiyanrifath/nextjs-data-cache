import React from 'react';
export const instant = false;

const ProductIdPage = async ({ params }) => {
    const { productId } = await params;
    const res = await fetch(`http://localhost:5000/products/${productId}`);
    const product = await res.json();

    return (
        <div>
            <h2>Product Details</h2>
            <p>{product.name}</p>
            <p>{product.description}</p>
            <p>{product.price}</p>
        </div>
    );
};
export default ProductIdPage;