import { useState } from "react"

const Rgba = () =>{
    const [r,setR]=useState(0);
    const [g,setG]=useState(0);
    const [b,setB]=useState(0);
    const [a,setA]=useState(0);


    const color = `rgba(${r},${g},${b},${a})`;

    return(
        <>
        <div>
            <h2>RGBA Selector</h2>
            <div>
                <label>R     :  </label>
                <input type="range" name="" id="" min="0" max="255" value={r} onChange={(e)=>setR(e.target.value)} />
            </div>
            <div>
                <label>G : </label>
                <input type="range" min="0" max="255" value={g} onChange={(e)=>setG(e.target.value)} />
            </div>
            <div>
                <label>B   :    </label>
                <input type="range" min="0" max="255" value={b} onChange={(e)=>setB(e.target.value)} />
            </div>
            <div>
                <label>A  :    </label>
                <input type="range" min="0" max="1" step="0.1" value={a} onChange={(e)=>setA(e.target.value)} />
            </div>

            <p>Color code : <b>{color}</b></p>
            <div style={{
                marginTop:"20px",
                width : "250px",
                height : "150px",
                background:color,
                border:"2px solid black"
            }}>

            </div>
        </div>
        
        </>
    )

}
export default Rgba