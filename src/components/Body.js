import  RestaurantCard from "./RestaurantCard";
import { restrautList } from "./utils/mockData";
import { useState } from "react";


export const Body = () => {

  const [listOfRestaurants, setlistOfRestaurants] = useState(restrautList)

  return (
    <div className="body">
      <div className="filter">
        <button className="filter-btn" onClick={() =>{
          const filteredList = listOfRestaurants.filter((res)=>
            res.data.avgRating >= 4
          )
          setlistOfRestaurants(filteredList)
        }}>Top rated Restaurant</button>
      </div>
      <div className="res-container">
        {listOfRestaurants.map((resto) => (
          <RestaurantCard key={resto.data.id} resData={resto} />
        ))}
      </div>
    </div>
  );
};


