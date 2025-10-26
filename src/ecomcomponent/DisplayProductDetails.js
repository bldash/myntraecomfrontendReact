import React,{useEffect,useState} from "react";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useParams } from "react-router-dom";
import axios from "axios";
const URL="http://localhost:8075/getImage/";

const DisplayProductDetails=()=>{

  const {id}=useParams();
  const[product,setProduct]=useState([]);
  const[wishListMsg,setWishListMessage]=useState(" ");
      const[addTocartMsg,setAddToCartMsg]=useState(" ");

    useEffect(()=>{
       init();

    },[])
    const init=()=>{
        axios.get("http://localhost:8075/getProductDetailsById/"+id).then((response)=>{
            console.warn(response.data);
            setProduct(response.data);
        }).catch((error)=>{
            console.warn(error.data);
        })

    }
    const wishListProduct=(id)=>{
      console.log("id"+id);
      axios.post("http://localhost:8075/addToWishList/"+id).then(
          (e)=>{
              setWishListMessage("product added to wishList!!!!!!!");
          }
      ).catch((error)=>{
          console.log("error",error.data);
      });
      
          }
            const addToCartProduct=(id)=>{
                console.log("id"+id);
                axios.post("http://localhost:8075/addToCart/"+id).then((res)=>{
                    setAddToCartMsg("product added to cart succssfully!!!!!");
                }).catch((err)=>{
                    console.log("error"+err.data);
                });
                
                    }
        
    
    
            return(
              
        <>
       <p className="product-add-msg" >{wishListMsg}</p> 
       <p className="product-add-msg"> {addTocartMsg}</p>
       <div className="con">
        <div className="product-detail-card">
              <Card style={{ width: '24rem'}}>
              <Card.Img  variant="top" src={URL+product.id} alt="logo" style={{width:'24rem',height:"24rem"}}  />
        
              <Card.Body>
                <div>

              
                </div>
                <Card.Text>
                 <p>RS.{product.price}</p>
                </Card.Text>
                <button className="btn-wishlist" onClick={()=>wishListProduct(product.id)}>WishList</button>
            <button className="btn-addtocart" onClick={()=>addToCartProduct(product.id)}>AddToCart</button>
              </Card.Body>
            </Card>
           
            </div>
            <div className="cont">
                 <div className="more-details"><h2 className="brandNamedisplay">{product.brand}</h2></div>
          
                <div className="more-details"><b className="product-add-detail">Name</b>:{product.name}</div>
                

                <div className="more-details"><b className="product-add-detail">Color</b>:{product.color}</div>
                
                
               
                <label ><b className="product-add-detail">MoreDetails:</b></label><br></br>
                
                <div className="more-details">{product.productDetails}</div>
                
            
                
            </div>
         
            </div>
            </>   

     
     
    )
       

}
export default DisplayProductDetails;