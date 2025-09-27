import { useState } from "react"

const Hsl = () =>{
    const [h,setH]=useState(0);
    const [s,setS]=useState(0);
    const [l,setL]=useState(0);

    const color = `hsl(${h},${s}%,${l}%)`;

    return(
        <>
        <div>
            <h2>HSL Selector</h2>
            <div>
                <label>H : </label>
                <input type="range" name="" id="" min="0" max="357" value={h} onChange={(e)=>setH(e.target.value)} />
            </div>
            <div>
                <label>S : </label>
                <input type="range" name="" id="" min="0" max="100" value={s} onChange={(e)=>setS(e.target.value)}  />
            </div>
            <div>
                <label>L : </label>
                <input type="range" min="0" max="100" value={l} onChange={(e)=>setL(e.target.value)} />
            </div>

            <p>Color : <b>{color}</b></p>

            <div style={{
                marginTop : "20px",
                width : "250px",
                height : "150px",
                background: color,
                border: "2px solid black",
            }}>
            </div>
        </div>
        </>

    )

}
export default Hsl