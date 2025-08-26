// This file initializes the online shop application and manages the rendering of components.

import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

function App() {
    const [cartItems, setCartItems] = useState([]);

    const handleAddMi = (product) => {
        setCartItems([...cartItems, product]);
    };

    return (
        <div>
            <Header />
            <div className="main-row">
                <ProductList onAddMi={handleAddMi} />
                <Cart items={cartItems} />
            </div>
            <h1>Xin chào, cửa hàng hoạt động!</h1>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('root'));