import React from 'react'

const Cards = ({img,name,price}) => {
  return (
    <div>
        <div >
         <div style={{
            height: "40vh",
            width: "13vw",
            backgroundColor:"rgb(231, 139, 208)",
            border:"20px",
            borderRadius: "20px",
            padding: "10px",
            textAlign: "center",
            boxShadow: "20px 20px 20px rgb(111, 108, 112)",
            fontSize:"30px",
          }}>
            <img src={img} alt=""  style={{height:"30vh",width:"10vw",textAlign:"center",backgroundColor:"white"}} />
        <h2>{name}</h2>
        <h4>{price}</h4>
        <button
            style={{
              backgroundColor: "red",
              borderRadius: "20px",
              color: "white",
              border: "purple",
              padding: "30px 40px",
             fontSize:"30px"
            }}>Apply</button>
        </div>

           
                              
      </div>
    </div>
  )
}

export default Cards