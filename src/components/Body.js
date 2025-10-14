import RestaurantCards, { withOpenLabel } from "./RestaurantCards";
import { useState, useEffect, useContext } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router";
import useStatus from "../utils/useStatus";
import UserContext from "../utils/UserContext";

const Body = () => {
  // Local State variable - Super Powerful React variable
  const [listOfRes, setlistOfRes] = useState([]);
  const [filteredListOfRes, setfilteredListOfRes] = useState([]);
  const [searchText, setsearchText] = useState("");

  const fetchData = async () => {
    const response = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=26.9154778&lng=80.9426556&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );

    const json = await response.json();

    setlistOfRes(
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );

    setfilteredListOfRes(
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
  };

  useEffect(() => {
    fetchData();
  }, []);

  const status = useStatus();
  if (!status) {
    return <h1>Looks like you're offline!! Please connect to the Internet</h1>;
  }

  // Conditional Rendering
  if (listOfRes.length === 0) {
    return <Shimmer />;
  }

  const RestaurantCardsOpen = withOpenLabel(RestaurantCards);

  const {loggedInUser, setUserName} = useContext(UserContext);

  return (
    <div className="body">
      <div className="filter flex">
        <div className="search m-4">
          <input
            type="text"
            data-testid="searchInput"
            className="border-1"
            value={searchText}
            onChange={(e) => {
              setsearchText(e.target.value);
            }}
          />
          <button
            className="m-4 p-2 bg-green-200 rounded-lg"
            onClick={() => {
              setfilteredListOfRes(
                listOfRes.filter((res) =>
                  res.info.name.toLowerCase().includes(searchText.toLowerCase())
                )
              );
            }}
          >
            Search
          </button>
        </div>
        <button
          className="m-6 p-3 bg-gray-200 rounded-lg"
          onClick={() => {
            const filterListOfRes = listOfRes.filter(
              (res) => res.info.avgRating > 4.3
            );
            setfilteredListOfRes(filterListOfRes);
          }}
        >
          Top Rated Restaurants
        </button>
        <input
          type="text"
          className="m-8 p-2 border-2 rounded-lg placeholder:text-gray-500"
          placeholder="Enter Username..."
          value={loggedInUser}
          onChange={(e) => {
            setUserName(e.target.value);
          }}
        />
      </div>
      <div className="flex flex-wrap">
        {filteredListOfRes.map((res) => (
          <Link key={res?.info?.id} to={"/restaurants/" + res?.info?.id}>
            {res?.info?.isOpen ? (
              <RestaurantCardsOpen resData={res?.info} />
            ) : (
              <RestaurantCards resData={res?.info} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
