import { useState,useEffect } from "react";

function EffectTimer(){
    const [seconds,setseconds]=useState(0);

    useEffect(()=>{
        console.log("Timer Mounted");

        const interval =setInterval(()=>{
            setseconds(prev=>prev+1);
        },1000);

        return()=>{
            console.log("Timer Unmounted");
            clearInterval(interval);

        };
    },[]);

    useEffect(()=>{
        console.log("Timer update:",seconds);
    },[seconds]);

    return(
     <div className="card shadow-lg border-0 text-center p-4">
      <h3 className="text-primary">Functional Timer</h3>

      <h1 className="display-1 fw-bold text-success">
        {seconds}
      </h1>

      <p className="text-muted">Seconds</p>

      <span className="badge bg-success">
        useEffect Hook
      </span>
    </div>
  );
}

export default EffectTimer;