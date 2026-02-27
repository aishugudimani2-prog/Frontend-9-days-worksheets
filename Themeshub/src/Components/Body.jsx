import React from "react";
import Cards from "./Cards";
import Topcards from "./Topcards";

const Body = () => {
  return (
    <div><div>
   
        <div className="toppic" style={{display:"flex",flexDirection:"row",fontSize:"50px",justifyContent:"space-around",color:"white"}} >
          <img src="https://www.datwebdigital.com/DWD/wp-content/uploads/2012/06/logo-design.jpg" alt=""  style={{height:"25vh",borderRadius:"50%  90%",marginRight:"50%"
            
          }}/>

          <h1><i>Themeshub</i></h1>
          
          </div>
    </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "50px",
          fontSize: "60px",
          
          
        }}
      >
        <h1>New Font Arrives</h1>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection:"row",
          gap: "400px",
          flexWrap: "wrap",
        }}
      >
        <Cards
          img="https://th.bing.com/th/id/OIP.VLl1rtpY9QLECjzLoTOsTgHaNK?w=187&h=333&c=7&r=0&o=7&pid=1.7&rm=3"
          name="Vintage Retro Wallpaper"
          price="Free"
        />
        <Cards
          img="https://i1.wp.com/wallpaperaccess.com/full/1170259.jpg"
          name="Dream World Wallpaper"
          price="Free"
        />
        <Cards
          img="https://wallpaperbat.com/img/59274700-cute-plant-iphone-wallpaper-image.jpg"
          name="Cute Flower Wallpaper"
          price="Free"
        />
        <Cards
          img="https://images.stockcake.com/public/3/f/4/3f44733d-326f-480b-aeee-fb0a8ab9f0e3_large/retro-diner-twilight-stockcake.jpg"
          name="Retro Car Wallpaper"
          price="Free"
        />
        <Cards
          img="https://wallpapercave.com/wp/wp4501059.jpg"
          name="Asthetic Sunflower Wallpaper"
          price="Free"
        />
        <Cards
          img="https://wallpapercave.com/wp/wp4585550.jpg"
          name="Vintage Asthetic Wallpaper"
          price="Free"
        />
        <Cards
          img="https://i.pinimg.com/736x/b6/3c/dd/b63cddc8f1c7edb5924924210705065d.jpg"
          name="Asthetic Books Wallpaper"
          price="Free"
        />
        <Cards
          img="https://img.freepik.com/premium-photo/futuristic-beach-scene-with-digital-summer-oasis_1280275-79130.jpg"
          name="Futuristic Beach Wallpaper"
          price="Free"
        />
        <Cards
          img="https://i.pinimg.com/736x/c0/e0/42/c0e0422e77267ea5f50a10d9aa369c08.jpg"
          name="Pink Rose Wallpaper"
          price="Free"
        />
        <Cards
          img="https://img.freepik.com/premium-photo/wallpapers-bears-ducks-sun-rays-transportcore-anime-aesthetic-flowers-kawaii-manga_949806-32.jpg"
          name="Asthetic Bears Wallpaper"
          price="Free"
        />
        <Cards
          img="https://i.pinimg.com/originals/8c/05/5e/8c055ec5d463883f9f6cbf252ea52cfb.jpg"
          name="Asthetic Yellow Wallpaper"
          price="Free"
        />
        <Cards
          img="https://i.pinimg.com/originals/8c/05/5e/8c055ec5d463883f9f6cbf252ea52cfb.jpg"
          name="Asthetic Yellow Wallpaper"
          price="Free"
        />
      </div>
    </div>
  );
};

export default Body;
