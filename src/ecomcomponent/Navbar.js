
import React from "react";
import { Link } from "react-router-dom";
import Form from 'react-bootstrap/Form';

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const Navbar=()=>{


  return(
    <>
    <div >
        <div className="nav-bar">
        
           <div className="item-menu">
           
        
            <div>
            <a href="/">
        <img src="./images/menu3.jpg" alt="logo11234" className="home-logo"  />
            </a>
            </div>
            <div>
            <a href="/home">
        <img src="./images/myntra.png" alt="logo1123"  className="myntra-logo"/>
            </a>
            </div>
            </div>
       
            
          

          
          
            <div className="image-navar">
            <a href="/wishList">
            <img src="./images/wishlist1.jpg" className="wishlist-image" alt="logo" />
            </a>
            <a href="/addToCart">
            <img src="./images/cart1.jpg" className="cart-image" alt="logo12"  />
            </a>
            <a href="/uploadProduct">
            <img src="./images/profileimage1.jpg" className="upload-product-detail" alt="logo12"  />
            </a>
           
            </div>

        </div>
       
    </div>
    </>
)
}



export default Navbar;