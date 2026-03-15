import { useState } from "react";
import API from "../services/api";
function Transfer(){
    const [receiverId,setReceiverId]=useState("");
    const [amount,setAmount]=useState("");
    const handleTransfer=async()=>{
        const token=localStorage.getItem("token");
        try{
            await API.post("/account/transfer",{
                receiverId,
                amount
            },{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            });
            alert("Transfer Successful");
        }catch(err){
            alert("Transfer Failed");
        }
    };
    return(
        <div>
            <h2>Transfer Money</h2>
            <input placeholder="Receiver Id" onChange={(e)=>setReceiverId(e.target.value)}/>
             <input placeholder="Amount" onChange={(e)=>setAmount(e.target.value)}/>
             <button onClick={handleTransfer}>send</button>
        </div>
    );
}
export default Transfer;