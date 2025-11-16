import React, { useState } from 'react';
import './CartPageCss/CartTable.css';
import { MdDeleteOutline } from "react-icons/md";

const initialCart = [
    {
        id: 1,
        name: "Benzaxapine Croplex",
        sku: "26565",
        price: 19,
        quantity: 1
    },
    {
        id: 2,
        name: "Ombinazol Bonibamol",
        sku: "865727",
        price: 22,
        quantity: 1
    },
    {
        id: 3,
        name: "Dantotate Dantodazole",
        sku: "978656",
        price: 10,
        quantity: 1
    }
];

const CartTable = () => {
    const [cartItems, setCartItems] = useState(initialCart);

    const updateQuantity = (id, delta) => {
        setCartItems(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                    : item
            )
        );
    };

    const removeItem = (id) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    if (cartItems.length === 0) {
        return (
            <div className="defaultTable">
                <h1>No Data Found</h1>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <table className="cart-table">
                <thead>
                    <tr style={{ backgroundColor: "#adf1e9" }}>
                        <th>Package</th>
                        <th>ID</th>
                        <th>Price</th>
                        {/* <th>Quantity</th> */}
                        {/* <th>Total</th> */}
                        <th>Remove</th>
                    </tr>
                </thead>
                <tbody>
                    {cartItems.map(item => (
                        <tr key={item.id}>
                            <td className="product-cell">{item.name}</td>
                            <td>{item.sku}</td>
                            <td>₹{item.price}</td>
                            <td>
                                <button className="remove-btn" onClick={() => removeItem(item.id)}>
                                    <MdDeleteOutline size={20} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CartTable;
