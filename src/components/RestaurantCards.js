import { CDN_URL } from "../utils/constants";

const RestaurantCards = ({ resData }) => {
  // console.log(resData);
  
  const { name, cuisines, avgRating, cloudinaryImageId, sla } = resData;
  return (
    <div data-testid="resCard" className="m-4 p-2 w-[250px] rounded-lg bg-gray-100 hover:bg-gray-200">
      <img
        className="rounded-lg"
        alt="error"
        src={CDN_URL + cloudinaryImageId}
      />
      <h3 className="font-bold py-4 text-lg">{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{avgRating}</h4>
      <h4>{sla?.deliveryTime} min</h4>
    </div>
  );
};

// Higher Order Component: (input - RestaurantCards => output - RestaurantCardsPromoted)
export const withOpenLabel = (RestaurantCards) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black text-white m-2 p-2 rounded-lg">Open</label>
        <RestaurantCards {...props} />
      </div>
    );
  };
};

export default RestaurantCards;
