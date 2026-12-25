import { useState } from "react";
import ClassTimer from "./classtimer";
import EffectTimer from "./effecttimer";

function Lifecycle(){
    const [timertype,settimettype]=useState("class");
    const [showtimer,setshowtimer]=useState(true);

    return(
        <div className="containet-fuild bg-light py-5">
            <div className="container">
                <div className="text-center-mb-5">
                    <h1 className="fw-bold text-primary">
                        React Timer Appilication
                    </h1>

                    <p className="text-muted">understanding react component</p>
                </div>

                <div className="d-flex justify-content-center gap-3 mb-4">

                    <button
                    className="btn btn-primary"
                    onClick={()=>{
                        settimettype("class");
                        setshowtimer(true);
                    }}>Class Timer</button>

                    <button className="btn btn-success"
                    onClick={()=>{
                        settimettype("effect");
                        setshowtimer(true);
                        }}>useEffect Timer</button>

                    
                </div>

                <div className="text-center mb-4">
                    <button className={`btn ${showtimer ? "btn-danger" : "btn-warning"}`} 
                    onClick={()=>setshowtimer(!showtimer)}>
                             {showtimer ? "Unmount Timer" : "Mount Timer"}
                    </button>
                </div>

                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5">
                        {showtimer && (
                            timertype==="class" ? <ClassTimer/>:<EffectTimer/>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Lifecycle;