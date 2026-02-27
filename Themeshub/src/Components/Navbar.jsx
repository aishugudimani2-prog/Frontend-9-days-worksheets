import React from "react";

const Navbar = () => {
  return (
    <div>
      <div style={{ borderRadius: "8px", height: "8vh", textAlign: "center" }}>
        <input
          type="text"
          placeholder="🔍Search for themes"
          style={{
            padding: "20px",
            
            width: "80vw",
            fontSize: "50px",
            border:"5px solid black",
            borderRadius:"20px",
            
          }}
        />
      </div>
      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "space-around",
          fontSize: "70px",
        }}
      >
        <span style={{ borderBottom: "10px" }}>
          Home{" "}
          <img
            src="https://cdn-icons-png.flaticon.com/128/1946/1946436.png"
            alt=""
            style={{ height: "4vh", width: "2vw" }}
          />
        </span>
        <span style={{ borderBottom: "10px" }}>
          Themes{" "}
          <img
            src="https://cdn.iconscout.com/icon/premium/png-512-thumb/themes-icon-svg-download-png-906209.png?f=webp&w=256"
            alt=""
            style={{ height: "4vh", width: "2vw" }}
          />
        </span>
        <span style={{ borderBottom: "10px" }}>
          Fonts{" "}
          <img
            src="https://cdn-icons-png.flaticon.com/128/8275/8275032.png"
            alt=""
            style={{ height: "4vh", width: "2vw" }}
          />
        </span>
        <span style={{ borderBottom: "10px" }}>
          Wallpapers{" "}
          <img
            src="https://cdn-icons-png.flaticon.com/128/6364/6364002.png"
            alt=""
            style={{ height: "4vh", width: "2vw" }}
          />
        </span>
      </div>
    </div>
  );
};

export default Navbar;
