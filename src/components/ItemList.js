import { useDispatch } from "react-redux";
import { CDN_URL } from "../utils/constants";
import { addItem } from "../utils/cartSlice";

const ItemList = ({ items }) => {
  const dispatch = useDispatch(); // returns a function

  const handleAddItem = (item) => {
    // Dispatch an action -
    dispatch(addItem(item));
  };

  return (
    <div>
      {items.map((item) => {
        const { name, defaultPrice, price, description, id, imageId } =
          item?.card?.info;
        return (
          <div
            data-testid="foodItems"
            key={id}
            className="flex justify-between border-gray-300 border-b-2"
          >
            <div className="w-3/4 text-left m-2 p-2">
              <div className="text-lg">{name}</div>
              <div className="text-sm">
                ₹{defaultPrice / 100 || price / 100}
              </div>
              <p className="text-sm py-2 opacity-50">{description}</p>
            </div>
            <div className="w-1/4 m-2 p-2 relative">
              <img src={CDN_URL + imageId} className="rounded-lg" />
              <button
                className="absolute -mt-8 -ml-13 px-8 py-2 bg-white text-green-700 rounded-lg cursor-pointer"
                onClick={() => handleAddItem(item)}
              >
                Add +
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ItemList;
