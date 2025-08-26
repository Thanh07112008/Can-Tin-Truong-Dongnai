import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../utils/api';

const products = [
    {
        name: "Phở Bò",
        price: 40000,
        image: "https://cdn.tgdd.vn/2021/06/CookProduct/1200-1200x676-13.jpg"
    },
    {
        name: "Bánh Mì Thịt",
        price: 20000,
        image: "https://cdn.tgdd.vn/2021/06/CookProduct/1200-1200x676-2.jpg"
    },
    {
        name: "Cơm Tấm",
        price: 35000,
        image: "https://cdn.tgdd.vn/2021/06/CookProduct/1200-1200x676-14.jpg"
    },
    {
        name: "Bún Chả",
        price: 45000,
        image: "https://cdn.tgdd.vn/2021/06/CookProduct/1200-1200x676-11.jpg"
    },
    {
        name: "Gỏi Cuốn",
        price: 25000,
        image: "https://cdn.tgdd.vn/2021/06/CookProduct/1200-1200x676-9.jpg"
    },
    {
        name: "Mì",
        price: 50000,
        image: "https://cdn.tgdd.vn/2021/06/CookProduct/mi-goi-thit-bo-1200x676.jpg"
    }
];

const ProductList = ({ onAddMi }) => {
    return (
        <section id="products">
            <h2>Sản phẩm hiện có</h2>
            <div>
                {products.map((product, idx) => (
                    <div key={idx} style={{border: '1px solid #ccc', margin: 8, padding: 8, borderRadius: 8}}>
                        <img src={product.image} alt={product.name} width={120} /><br />
                        <b>{product.name}</b>
                        <div>Giá: {product.price.toLocaleString()} VNĐ</div>
                        <button onClick={() => onAddMi(product)}>Thêm vào giỏ</button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProductList;