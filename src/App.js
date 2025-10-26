
import './App.css';
import {Routes,Route} from 'react-router-dom';
import Home from './ecomcomponent/Home';

import DisplayProductDetails from './ecomcomponent/DisplayProductDetails';
import UploadProductDetails from './ecomcomponent/UploadProductDetails';
import AddToCart from './ecomcomponent/AddToCart';
import WishList from './ecomcomponent/WishList';
import Navbar from './ecomcomponent/Navbar';
import IndexDisplay from './ecomcomponent/IndexDisplay';

function App() {
  return (
    <div className="App">
    <Navbar></Navbar>
     <Routes>
     <Route path="/" element={<IndexDisplay></IndexDisplay>}></Route>
     <Route path="/home" element={<Home></Home>}></Route>
     <Route path="/productDetails/:id" element={<DisplayProductDetails></DisplayProductDetails>}></Route>
     <Route path="/uploadProduct" element={<UploadProductDetails></UploadProductDetails>}></Route>
     <Route path="/addToCart" element={<AddToCart></AddToCart>}></Route>
     <Route path="/wishList" element={<WishList></WishList>}></Route>
   

     </Routes>
    </div>
  );
}

export default App;
