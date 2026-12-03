import Link from 'next/link';
import React from 'react';

const ProductCard = ({ product }) => {
    const { id, name, price, title, description } = product;
    return (
        <div className="card bg-base-100 w-100 shadow-sm">
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>{title}</p>
                <p>{description}</p>
                <p>{price}</p>
                <div className="card-actions justify-end">
                    {/* <button className="btn btn-primary">Buy Now</button> */}
                    <Link href={`/products/${id}`}>
                        <button className="btn btn-primary">Show Details</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;