
import {Routes,Link, Route } from "react-router-dom"


const Side = () =>{
    return(
        <>
        <aside style={{
            width:"200px",
            height : "100vh",
            background:"",
            padding: "20px",
        }}>
            <h3><strong>Color picker type</strong></h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
                <li><Link to="/Rgb" >RGB</Link></li>
                <li><Link to="/Rgba"  >RGBA</Link></li>
                <li><Link to="/Hsl"  >HSL</Link></li>
                <li><Link to="/Hsla"  >HSLA</Link></li>
                <li><Link to="/Hex"  >HEX</Link></li>
            </ul>
        </aside>
        </>
    )

}
export default Side