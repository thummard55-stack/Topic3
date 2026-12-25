import { useState } from "react";

function useLocaclStorage(key,initialvalue){
    const [value,setvalue]=useState(()=>{
        try{
            const storevalue = localStorage.getItem(key);
            
            return storevalue !== null  ? JSON.parse(storevalue) : initialvalue;
            
        }catch(error){
            console.error("Error reading localstorage:",error);
            return initialvalue;
        }
    });

    const upadtevalue = (newvalue)=>{
        try{
            const valueTostore = newvalue instanceof Function ? newvalue(value) : newvalue;

            setvalue(valueTostore);

            localStorage.setItem(key,JSON.stringify(valueTostore));
        }catch(error){
            console.error("Error saving loacalstorage",error);
        }
        
    };
    return [value,upadtevalue];
}

export default useLocaclStorage;