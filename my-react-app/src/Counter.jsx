import { useState } from "react";



function Counter(){
    
let [count , setcount]= useState(0);
let addvalue = ()=>{
    if(count<5){
       setcount(count+1)
    }
     
}
let removeValue = ()=>{
        if(count>0){
            setcount(count-1)
        }
       
}
    return (<div>
        count is {count }
        <br />
       <button onClick={addvalue}>add value</button>
       <br />
       <button onClick={removeValue}>remove value</button>
    </div> );

}

export default Counter