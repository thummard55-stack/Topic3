
import { useState,useEffect } from "react";

function useDebounce(value,delay=500){
    const [debouncedvalue,setdebouncedvalue]=useState(value);

    useEffect(()=>{
        const timer =setTimeout(()=>{
            setdebouncedvalue(value);
        },delay);

        return ()=>{
            clearTimeout(timer);
        };
    },[value,delay]);

    return debouncedvalue;
}

export default useDebounce;