import './CartPage.css';
import CartTotalSection from '../PageElements/CartPageElements/CardTotalSection.jsx';
import CartBannerSection from '../PageElements/CartPageElements/CartBannerSection.jsx';
// import ConsultSection from '../PageElements/HomePageElements/ConsultSection.jsx';

import { useCart } from '../Contexts/Cart.contexts.jsx';



export default function CartPage() {
    const { cartItems, removeFromCart } = useCart();
    // const [cartItems, setCartItems] = useState([
    //     {
    //         id: 1,
    //         product: 'Full Body Checkup',
    //         components: 87,
    //         price: 1499,
    //         quantity: 1,
    //     },
    //     {
    //         id: 2,
    //         product: 'Thyroid Panel',
    //         components: 5,
    //         price: 699,
    //         quantity: 1,
    //     },
    //     {
    //         id: 1,
    //         product: 'Full Body Checkup',
    //         components: 87,
    //         price: 1499,
    //         quantity: 1,
    //     },
    //     {
    //         id: 2,
    //         product: 'Thyroid Panel',
    //         components: 5,
    //         price: 699,
    //         quantity: 1,
    //     }, {
    //         id: 1,
    //         product: 'Full Body Checkup',
    //         components: 87,
    //         price: 1499,
    //         quantity: 1,
    //     },
    //     {
    //         id: 2,
    //         product: 'Thyroid Panel',
    //         components: 5,
    //         price: 699,
    //         quantity: 1,
    //     },
    // ]);

    // const removeItem = (id) => {
    //     setCartItems(prev => prev.filter(item => item.id !== id));
    // };

    const price = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discount = price === 0 ? 0 : price > 3000 ? 300 : price > 2000 ? 200 : 100;
    const tax = Math.round(price * 0.05); 

    return (
        <>
            <CartBannerSection />
            <div className="cartContainer">
                <h2>{cartItems?.length} test(s) added</h2>
                <div className="cartTableSection">
                    <div className="cartTableLeft">
                        {cartItems.length > 0 ? (
                            <table className="cart-table">
                                <thead>
                                    <tr>
                                        <th>Test Name</th>
                                        {/* <th>Components</th> */}
                                        <th>Price</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cartItems.map((item) => (
                                        <tr key={item.id}>
                                            <td className="product-cell">{item.product}</td>
                                            {/* <td>{item.components} Tests</td> */}
                                            <td>₹{item.price}</td>
                                            <td>
                                                <button
                                                    className="remove-btn"
                                                    onClick={() => removeFromCart(item.id)}
                                                >
                                                    Remove
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="defaultTable">No Test Package(s) Found</div>
                        )}
                    </div>
                    <div className="cartTotalSection">
                        <CartTotalSection price={price} discount={cartItems.length > 0 ? discount : 0} tax={tax} />
                    </div>
                </div>
            </div>
            {/* <ConsultSection /> */}
        </>
    );
}
