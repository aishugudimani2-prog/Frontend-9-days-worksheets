import React from "react";

const Top = () => {
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          boxShadow: "5px 5px 10px grey",
        }}
      >
        <div style={{ display: "flex", flexDirection: "row", gap: "35px" }}>
          <h1 style={{ color: "red" }}>KFC</h1>
          <h4 style={{ paddingTop: "10px" }}>Menu</h4>
          <h4 style={{ paddingTop: "10px" }}>Deals</h4>
        </div>
        <div style={{ display: "flex", flexDirection: "row", gap: "40px" }}>
          <h1>login</h1>
          <h3 style={{ paddingTop: "10px" }}>🛒</h3>
        </div>
      </div>
      <div
        style={{
          backgroundColor: "black",
          color: "#fff",
          marginTop: "-20px",
          gap: "20px",
          padding: "10px",
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
        }}
      >
        <h3>LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN</h3>
        <button
          style={{
            padding: "0px 20px",
            backgroundColor: "red",
            color: "#fff",
            borderRadius: "30px",
            border: "none",
          }}
        >
          Start order
        </button>
      </div>
    </div>
  );
};

export default Top;
