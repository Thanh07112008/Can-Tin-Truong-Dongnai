import React from 'react';

export default function Cart({ items }) {
    return (
        <section id="cart">
            <h2>Giỏ hàng của bạn</h2>
            {items.length === 0 && <p>Chưa có sản phẩm nào.</p>}
            <ul>
                {items.map((item, idx) => (
                    <li key={idx} style={{margin: '10px 0'}}>
                        <img src={item.image} alt={item.name} width="60" style={{verticalAlign: 'middle'}} />
                        <span style={{marginLeft: 8}}>{item.name} - {item.price.toLocaleString()} VNĐ</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}