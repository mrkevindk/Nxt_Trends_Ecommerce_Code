// Write your code here
import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      const totalAmount = cartList.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      )

      return (
        <div className="cart-card-container">
          <div className="cart-summary">
            <h1 className="cart-summary-heading">
              Order Total:
              <span className="cart-summary-total-price">
                Rs {totalAmount}/-
              </span>
            </h1>
            <p className="cart-summary-items">
              {cartList.length} Items in cart
            </p>
            <button className="checkout-button" type="button">
              Checkout
            </button>
          </div>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
