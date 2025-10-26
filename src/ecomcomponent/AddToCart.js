import React,{useEffect,useState} from "react";


import axios from 'axios';
import Button from 'react-bootstrap/Button';
import { Link } from "react-router-dom";
import Card from 'react-bootstrap/Card';
const URL="http://localhost:8075/getAddToCartImage/";

const AddToCart=()=>{
  
    const[productList,setProductList]=useState([]);
    const[deleteMsg,setDeleteMessage]=useState(" ");
      const[wishListMsg,setWishListMessage]=useState(" ");

    useEffect(()=>{
       init();

    },[])
    const init=()=>{
        axios.get("http://localhost:8075/getAddToCartProductList").then((response)=>{
            console.warn(response.data);
            setProductList(response.data);
            
        }).catch((error)=>{
            console.warn(error.data);
        })

    }
    const filterResult=(gender)=>{
       
        const filteredData = productList.filter(item => item.gender=== 'male');
        setProductList(filteredData);
      
    }
    const addToCartProductDelete=(id)=>{
        axios.delete("http://localhost:8075/deleteFromAddToCart/"+id);
        setDeleteMessage("product removed form the cart !!!!!!");
        init();

    }
    const moveToWishList=(id)=>{
        console.log("id"+id);
        axios.post("http://localhost:8075/addToWishList/"+id).then(
            (e)=>{
                setWishListMessage("product added to wishList!!!!!");
            }
        ).catch((error)=>{
            console.log("error",error.data);
        });

    }
    return(
        <>
         <p className="product-add-msg">{wishListMsg}</p>
        <p className="product-add-msg">{deleteMsg}</p>
        
     
                    <div className='row' style={{marginTop:'4%', marginLeft:'2%'}}>
    {
        productList.map((e)=>(
            <Card style={{ width: '18rem' }}>
                   <Link to={"/productDetails/"+e.id}>
            <Card.Img variant="top" src={URL+e.id} alt="logo" />
            </Link>
            <Card.Body>
           
              <Card.Text>
              <p>RS.{e.price}</p>
              </Card.Text>
            
              <button className="btn-wishlist-cart" onClick={()=>moveToWishList(e.id)} >MoveToWishList</button>
              <button className="btn-addtocart-cart" onClick={()=>addToCartProductDelete(e.id)} >RemoveItem</button>
              
             
              
             
              
            </Card.Body>
          </Card>
            
        ))

    }
  </div>
    
                    
                 

                
      </>
    )
}
export default AddToCart;