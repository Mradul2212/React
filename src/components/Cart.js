import { useDispatch, useSelector } from "react-redux";
import ItemList from "./ItemList";
import { clearCart } from "../utils/cartSlice";

const Cart = () => {
  const cartItem = useSelector((store) => store.cart.items);

  const dispatch = useDispatch();

  const handleClearCart = () => {
    dispatch(clearCart());
  }

  return (
    <div className="text-center m-4 p-4">
      <button className="text-2xl border-2 bg-black text-white m-2 p-2 rounded-lg cursor-pointer" onClick={handleClearCart}>
        Clear Cart
      </button>
      <ItemList items={cartItem} />
    </div>
  );
};

export default Cart;
