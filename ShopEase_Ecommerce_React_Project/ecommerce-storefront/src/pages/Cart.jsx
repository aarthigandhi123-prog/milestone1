import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, increase, decrease, remove, total } = useCart();

  if (cart.length === 0) {
    return (
      <div className="empty-state cart-empty">
        <div>🛒</div>
        <h1>Your cart is empty</h1>
        <p>Looks like you haven’t added anything yet.</p>
        <Link className="button primary" to="/">Continue shopping</Link>
      </div>
    );
  }

  return (
    <section className="cart-page">
      <div className="section-heading">
        <div><p className="eyebrow">YOUR SELECTION</p><h1>Shopping cart</h1></div>
        <span className="result-count">{cart.reduce((sum, item) => sum + item.quantity, 0)} items</span>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <article className="cart-item" key={item.id}>
              <div className="cart-product-image"><img src={item.image} alt={item.title} /></div>
              <div className="cart-product-info">
                <h3>{item.title}</h3>
                <p className="category-label">{item.category}</p>
                <strong>${item.price.toFixed(2)}</strong>
                <div className="quantity-control">
                  <button onClick={() => decrease(item.id)} aria-label={`Decrease ${item.title} quantity`}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increase(item.id)} aria-label={`Increase ${item.title} quantity`}>+</button>
                </div>
              </div>
              <div className="cart-item-end">
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                <button className="remove-button" onClick={() => remove(item.id)}>Remove</button>
              </div>
            </article>
          ))}
        </div>

        <aside className="order-summary">
          <h2>Order summary</h2>
          <div className="summary-line"><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div>
          <div className="summary-line"><span>Shipping</span><strong>Free</strong></div>
          <div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
          <button className="button primary full-button" onClick={() => alert("Demo checkout: no payment will be processed.")}>Proceed to checkout</button>
          <Link className="continue-link" to="/">Continue shopping</Link>
        </aside>
      </div>
    </section>
  );
}
