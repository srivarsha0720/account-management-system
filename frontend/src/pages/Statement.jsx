import { useEffect,useState } from "react";
import API from "../services/api";
function Statement(){
    const [transactions,setTransactions]=useState([]);
    useEffect(()=>{
        const fetchTransactions=async()=>{
            const token=localStorage.getItem("token");
            const res=await API.get("/account/statement",{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            });
            setTransactions(res.data);
        };
        fetchTransactions();
    },[]);
    return(
        <div>
            <h2>Transaction History</h2>
            
            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Amount</th>
                        <th>Sender</th>
                        <th>Receiver</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.map((t,index)=>(
                <tr key={index}>
                    <td>
                        {new 
                        Date(t.created_at).toLocaleDateString()}
                    </td>
                    <td 
                    style={{
                        color:t.transaction_type==="credit"?"green":"red"
                    }}>
                        {t.transaction_type}
                    </td>
                    <td>{t.amount}</td>
                    <td>{t.sender_id}</td>
                    <td>
                        {t.receiver_id}
                    </td>
                </tr>
                    
            ))}
                </tbody>
            </table>

        </div>
    );
}
export default Statement;