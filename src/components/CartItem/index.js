import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import {AiFillCloseCircle} from 'react-icons/ai'

import CartContext from '../../context/CartContext'

import './index.css'

const CartItem = props => (
  <CartContext.Consumer>
    {value => {
      const {
        removeCartItem,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
      } = value
      const {cartItemDetails} = props
      const {id, title, brand, quantity, price, imageUrl} = cartItemDetails

      const onRemoveCartItem = () => {
        console.log('Removing item:', id)
        removeCartItem(id)
      }

      const onIncrement = () => {
        console.log('Increment Clicked:', id)
        incrementCartItemQuantity(id)
      }

      const onDecrement = () => {
        console.log('Decrement Clicked: ', id, 'Current Quantity: ', quantity)
        if (quantity > 1) {
          console.log('Calling decrementCartItemQuantity')
          decrementCartItemQuantity(id)
        } else {
          console.log('Calling removeCartItem')
          removeCartItem(id)
        }
      }

      return (
        <li className="cart-item">
          <img className="cart-product-image" src={imageUrl} alt={title} />
          <div className="cart-item-details-container">
            <p className="cart-product-title">{title}</p>
            <p className="cart-product-brand">by {brand}</p>
            <div className="cart-quantity-container">
              <button
                type="button"
                data-testid="minus"
                className="quantity-controller-button"
                onClick={onDecrement}
              >
                <BsDashSquare color="#52606D" size={12} />
              </button>
              <p
                className="cart-quantity"
                data-testid={`cart-item-quantity-${id}`}
              >
                {quantity}
              </p>

              <button
                type="button"
                data-testid="plus"
                className="quantity-controller-button"
                onClick={onIncrement}
              >
                <BsPlusSquare color="#52606D" size={12} />
              </button>
            </div>
            <p className="cart-total-price">Rs {price * quantity}/-</p>
            <button
              className="remove-button"
              type="button"
              data-testid="remove"
              onClick={onRemoveCartItem}
            >
              Remove
            </button>
          </div>
          <button
            className="delete-button"
            type="button"
            onClick={onRemoveCartItem}
          >
            <AiFillCloseCircle color="#616E7C" size={20} />
          </button>
        </li>
      )
    }}
  </CartContext.Consumer>
)

export default CartItem
