import RestaurantCard from "./RestaurantCard";
import { restrautList } from "./utils/mockData";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "./utils/useOnlineStatus"

export const Body = () => {
  const [listOfRestaurants, setlistOfRestaurants] = useState([]);
  const [filteredResto, setfilteredResto] = useState([])
  const [searchtext, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.62448069999999&page_type=DESKTOP_WEB_LISTING",
    );

    const json = await data.json();
    setlistOfRestaurants(
      json.data?.cards[4].card.card.gridElements.infoWithStyle.restaurants)
    setfilteredResto(
      json.data?.cards[4].card.card.gridElements.infoWithStyle.restaurants
    );
  };

  const onlineStatus = useOnlineStatus()

  if(onlineStatus == false ) return <h1>oopss no internet connection....</h1>

  return listOfRestaurants == 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input
            type="text"
            className="search-box"
            value={searchtext}
            onChange={(e) => setSearchText(e.target.value)}
            
          />
          <button
            onClick={() => {
              const filteredRestaurant = listOfRestaurants.filter((resto) =>
                resto.info.name
                  .toLowerCase()
                  .includes(searchtext.toLocaleLowerCase()),
              );
              setfilteredResto(filteredRestaurant)
            }}
          >
            Search
          </button>
        </div>
        <button
          className="filter-btn"
          onClick={() => {
            const filteredList = listOfRestaurants.filter(
              (res) => res.avgRating >= 4,
            );
            setlistOfRestaurants(filteredList);
          }}
        >
          Top rated Restaurant
        </button>
      </div>
      <div className="res-container">
        {filteredResto.map((resto) => (
          <Link to= {"/restaurant/" + resto.info.id} key= {resto.info.id}><RestaurantCard key={resto.info.id} resData={resto} /></Link>
        ))}
      </div>
    </div>
  );
};
