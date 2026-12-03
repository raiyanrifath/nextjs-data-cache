import React from 'react';
import ProductCard from '../components/ProductCard';
export const instant = false;

const getProducts = async () => {
    const res = await fetch('http://localhost:5000/products',{cache:'force-cache'});
    return res.json();
}
const ProductsPage = async () => {
    const products = await getProducts();
    return (
        <div>
            <h2>Welcome to Products page :{products.length}</h2>
            <div className="grid grid-cols-3 gap-4">
                {
                  products.map(product => <ProductCard key={product.id} product={product} />)
                }
            </div>
        </div>
    );
};

export default ProductsPage;