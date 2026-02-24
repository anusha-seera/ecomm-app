import img1 from "../images/chudidar.webp"
import img2 from "../images/mobile.avif"
import img3 from "../images/watch.avif"
import img4 from "../images/shoes.avif"
import img5 from "../images/cosmo.webp"
import img6 from "../images/chain.avif"
import { useNavigate } from "react-router-dom"
function Product(){
    const navigate =useNavigate();
    const handleAddToCart=()=>{
        const isLoggedIn = localStorage.getItem("isLoggedIn");
        if(isLoggedIn == "true"){
            navigate("/Cart");

        } else {
            alert("Please Login First");
            navigate("/login");
        }
    }
    return(
        <>
        <div className="products">
            <div className="product">
            <img src={img1} alt="product1"/>
            <h3>Kanchipuri Anarkali</h3>
            <p>Rs.1000</p>
            <button onClick={handleAddToCart}>Add Cart</button>

            </div>
            <div className="product">
            <img src={img2} alt="product2"/>
            <h3>IPhone</h3>
            <p>Rs.70000</p>
             <button onClick={handleAddToCart}>Add Cart</button>

            </div>
            <div className="product">
            <img src={img3} alt="product3"/>
            <h3>Timeflex</h3>
            <p>Rs.1800</p>
             <button onClick={handleAddToCart}>Add Cart</button>

            </div>
            <div className="product">
            <img src={img4} alt="product4"/>
            <h3>WomiHeels (1+1 offer)</h3>
            <p>Rs.1500</p>
             <button onClick={handleAddToCart}>Add Cart</button>

            </div>
            <div className="product">
            <img src={img5} alt="product5"/>
            <h3>PearlCosmo</h3>
            <p>Rs.2000</p>
             <button onClick={handleAddToCart}>Add Cart</button>

            </div>
            <div className="product">
            <img src={img6} alt="product6"/>
            <h3>Lyrris</h3>
            <p>Rs.1900</p>
             <button onClick={handleAddToCart}>Add Cart</button>

            </div>
        </div>
        </>
    )
}
export default Product