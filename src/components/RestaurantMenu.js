import { useEffect } from "react";

const RestaurantMenu = () => {
  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    // const data = await fetch(
    //   "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9121181&lng=77.6445548&restaurantId=194610&catalog_qa=undefined&submitAction=ENTER",
    // );

    // const json = await data.json()
    // console.log(json)

     fetch('https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.977568509636875&lng=77.57942397147417&restaurantId=30034&catalog_qa=undefined&submitAction=ENTER', { method: 'DELETE' })
  .then(response => {
    // If there is no content, don't call response.json()
    if (response.status === 204 || response.headers.get('content-length') === '0') {
      return null; 
    }
    return response.json();


  })
  .then(data => console.log(data))
  };




  return (
    <div className="menu">
      <h1>RestoNAme</h1>
      <h2>Menu</h2>
      <ul>
        <li>Biriyani</li>
      </ul>
    </div>
  );
};

export default RestaurantMenu;
