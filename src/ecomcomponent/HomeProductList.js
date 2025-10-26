import React,{useEffect,useState} from "react";


import axios from 'axios';
import Button from 'react-bootstrap/Button';
import { Link } from "react-router-dom";
import Card from 'react-bootstrap/Card';
const URL="http://localhost:8075/getImage/";


const HomeProductList=()=>{
    const[productList,setProductList]=useState([]);
    const[wishListMsg,setWishListMessage]=useState(" ");
    const[addTocartMsg,setAddToCartMsg]=useState(" ");

    useEffect(()=>{
       init();

    },[])
    const init=()=>{
        axios.get("http://localhost:8075/getProductList").then((response)=>{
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
    const wishListProduct=(id)=>{
        console.log("id"+id);
        axios.post("http://localhost:8075/addToWishList/"+id).then(
            (e)=>{
                setWishListMessage("product added to wishList!!!!!");
            }
        ).catch((error)=>{
            console.log("error",error.data);
        });
        
            }


            const addToCartProduct=(id)=>{
                console.log("id"+id);
                axios.post("http://localhost:8075/addToCart/"+id).then((res)=>{
                    setAddToCartMsg("product added to cart succssfully!!!!");
                }).catch((err)=>{
                    console.log("error"+err.data);
                });
                
                    }
        


            
    return(
        <>
        <p className="product-add-msg">{wishListMsg}</p>
        <p className="product-add-msg">{addTocartMsg}</p>
       
        <div className='row' style={{marginTop:'4%', marginLeft:'2%'}}>
    {
        
        productList.map((e)=>(
            
            <Card style={{ width: '18rem' }}>
                <Link to={"/productDetails/"+e.id}>
            <Card.Img variant="top" src={URL+e.id} alt="logo" />
            </Link>
            <Card.Body>
              <Card.Title>Card Title</Card.Title>
              <Card.Text>
              
              </Card.Text>
              
            
              <div className="buuton-display">
              <button className="btn-wishlist" onClick={()=>wishListProduct(e.id)}>WishList</button>
              <button className="btn-addtocart" onClick={()=>addToCartProduct(e.id)}>AddToCart</button>
              </div>
             
              
             
              
            </Card.Body>
          </Card>
        
            
        ))
       

    }
  </div>
    
                    
                 

                 
      </>
    )

}
export default HomeProductList;