import React,{useEffect,useState} from "react";


import axios from 'axios';
import Button from 'react-bootstrap/Button';
import { Link } from "react-router-dom";
import Card from 'react-bootstrap/Card';
const URL="http://localhost:8075/getImage/";


const Home=()=>{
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
                    setAddToCartMsg("product added to cart succssfully!!!!!");
                }).catch((err)=>{
                    console.log("error"+err.data);
                });
                
                    }
                    


                    const filterResultByWomen=(women)=>{
       
                        const filteredData = productList.filter(item => item.gender=== 'women');
                        setProductList(filteredData);
                      
                    }
                    const filterResultByMen=(men)=>{
                        const filteredData = productList.filter(item => item.gender=== 'men');
                        setProductList(filteredData);

                    }
                    const filterResultByKids=(kids)=>{
                        const filteredData = productList.filter(item => item.gender=== 'kids');
                        setProductList(filteredData);

                    }
                    const filterResultJewellery=(jewellery)=>{
                        const filteredData = productList.filter(item => item.category=== 'jewellery');
                        setProductList(filteredData);

                    }
                    const filterResultSaree=(saree)=>{
                        const filteredData = productList.filter(item => item.category=== 'saree');
                        setProductList(filteredData);

                    }
                    const filterResultDress=(dress)=>{
                        const filteredData = productList.filter(item => item.category=== 'dress');
                        setProductList(filteredData); 
                    }
                    const filterResultShirt=(shirt)=>{
                        const filteredData = productList.filter(item => item.category=== 'shirt');
                        setProductList(filteredData); 

                    }
                    const filterResultKurta=(kurta)=>{
                        const filteredData = productList.filter(item => item.category=== 'kurta');
                        setProductList(filteredData); 

                    }
                    const filterResultTops=(tops)=>{
                        const filteredData = productList.filter(item => item.category=== 'tops');
                        setProductList(filteredData); 

                    }
                    const filterResultLehenga=(lehenga)=>{
                        const filteredData = productList.filter(item => item.category=== 'lehenga');
                        setProductList(filteredData); 

                    }
                    const filterResultwatches=(watch)=>{
                        const filteredData = productList.filter(item => item.category=== 'watch');
                        setProductList(filteredData); 

                    }
                    const filterResultSalwar=(salwar)=>{
                        const filteredData = productList.filter(item => item.category=== 'salwar');
                        setProductList(filteredData); 

                    }
                    const filterResultBeauty=(beauty)=>{
                        const filteredData = productList.filter(item => item.category=== 'beauty');
                        setProductList(filteredData); 


                    }
                    
                    
        


            
    return(
        <>
        <p className="product-add-msg">{wishListMsg}</p>
        <p className="product-add-msg">{addTocartMsg}</p>
        <div className="navbar-filter">
      
            <div >
                <Link className="brand" onClick={()=>filterResultByWomen("women")}>Women</Link>
                </div>
                <div >
                <Link className="brand"onClick={()=>filterResultByMen("men")}>Men</Link>
                </div>
                <div >
                <Link className="brand"onClick={()=>filterResultByKids("kids")}>Kids</Link>
                </div>
                <div >
                
                <Link className="brand"onClick={()=>filterResultJewellery("jewellery")}>Jewellery</Link>
                </div>
                <div >
                <Link className="brand" onClick={()=>filterResultSaree("saree")}>Saree</Link>
                </div>
                <div >
                <Link className="brand" onClick={()=>filterResultDress("dress")}>Dress</Link>
                </div>
                <div >
                <Link className="brand" onClick={()=>filterResultKurta("kurta")}>Kurta</Link>
                </div>

               

                <div >
                <Link className="brand" onClick={()=>filterResultShirt("shirt")}>Shirt</Link>
                </div>
                <div >
                <Link className="brand" onClick={()=>filterResultTops("tops")}>Tops</Link>
                </div>
             
                <div >
                <Link className="brand" onClick={()=>filterResultLehenga("lehenga")}>Lehenga</Link>
                </div>
                <div >
                <Link className="brand" onClick={()=>filterResultwatches("watch")}>Watches</Link>
                </div>
                <div >
                <Link className="brand" onClick={()=>filterResultSalwar("salwar")}>Salwar</Link>
                </div>
                <div >
                <Link className="brand" onClick={()=>filterResultBeauty("baeuty")}>Beauty&Makeup</Link>
                </div>
        </div>
       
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
              
            
              
              <button className="btn-wishlist" onClick={()=>wishListProduct(e.id)}>WishList</button>
              <button className="btn-addtocart" onClick={()=>addToCartProduct(e.id)}>AddToCart</button>
             
              
             
              
            </Card.Body>
          </Card>
        
            
        ))
       

    }
  </div>
    
                    
                 

                 
      </>
    )

}
export default Home;