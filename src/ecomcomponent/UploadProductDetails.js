import React,{useState} from "react";
import axios from "axios";

const UploadProductDetails=()=>{
    const [gender,setGender]=useState(" ");
    const [category,setCategory]=useState(" ");
    const [name,setName]=useState(" ");
    const [brand,setBrand]=useState(" ");
    const [color,setColor]=useState(" ");
    const [productDetails,setProductDetails]=useState(" ");
    const [price,setPrice]=useState(" ");
    const [discount,setDiscount]=useState(" ");
    const [file,setFile]=useState(" ");
    const[msg,setMsg]=useState(" ");
    const submitProductDetails=(e)=>{
        e.preventDefault();
      
        const formData=new FormData();
        formData.append("gender",gender);
        formData.append("category",category);
        formData.append("name",name);
        formData.append("brand",brand);
        formData.append("color",color);   
        formData.append("productDetails",productDetails);
        formData.append("price",price);
        formData.append("discount",discount);
        formData.append("file",file);
        axios.post("http://localhost:8075/uploadProductDetails",formData).then((response)=>{
            console.warn(response.data);
            setMsg("product details uploaded succesfully!!!!!")

        }).catch((error)=>{
            console.warn(error.data);
        })

    }
    
    return(

       <>
       <div className="bg-upload-image">
       <p className="product-add-msg">{msg}</p>
        <div className="container">
            <div className="row">
                <div className="col-md-6 offset-md-3">
                    <div className="card">
                        <div className="card-body">
                        <form onSubmit={submitProductDetails}>


                <div className="mb-3">
                <label>Gender</label>
                <input type="text" name="gender"  onChange={(e)=>setGender(e.target.value)} className="form-control"/><br/>
                </div>

                <div className="mb-3">

                <label>Category</label>
                <input type="text" name="category"  onChange={(e)=>setCategory(e.target.value)} className="form-control"/><br/>

                </div>

                <label>Name</label>
                <input type="text" name="name"  onChange={(e)=>setName(e.target.value)} className="form-control"/><br/>


                <label>Brand</label>
                <input type="text" name="brand"  onChange={(e)=>setBrand(e.target.value)} className="form-control"/><br/>


                <label>Color</label>
                <input type="text" name="color"  onChange={(e)=>setColor(e.target.value)} className="form-control"/><br/>


                <label>ProductDetail</label>
                <input type="text" name="productDetail"  onChange={(e)=>setProductDetails(e.target.value)} className="form-control"/><br/>



                <label>Price</label>
                <input type="text" name="price"  onChange={(e)=>setPrice(e.target.value)} className="form-control"/><br/>


                <label>Discount</label>
                <input type="text" name="discount"  onChange={(e)=>setDiscount(e.target.value)} className="form-control"/><br/>

                

              

                <label>UploadImage</label>
            <input type="file" name="file" onChange={(e)=>setFile(e.target.files[0])}  className="form-control"></input><br/><br/>
            <input type="submit" value="submit"  ></input>

            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

        </div>
        
        </>
        
    
    )
}
export default UploadProductDetails;

