import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
function Dashboard(){
    const [balance,setBalance]=useState(0);
    const navigate=useNavigate();
    useEffect(()=>{
        const fetchBalance=async()=>{
            const token=localStorage.getItem("token");
            const res=await API.get("/account/balance",{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            });
            setBalance(res.data.balance);
        };
        fetchBalance();
    },[]);
    return(
        <div>
            <h2>Dashboard</h2>
            <h3>Balance : {balance}</h3>
            <br/>
            <button onClick={()=>navigate("/transfer")}>
                send Money
            </button>
             <button onClick={()=>navigate("/statement")}>
                view Statement
            </button>

        </div>
    );
}
export default Dashboard;