import supabase from "../config/supabaseClient.js";
//console.log("Supabase client:",supabase);
export const getBalance=async (req,res)=>{
    const {data}=await supabase
    .from("users")
    .select("balance")
    .eq("id",req.user.id)
    .single();
    res.json(data);
};
export const transferMoney=async (req,res)=>{
    const {receiverId}=req.body;
    const amount=Number(req.body.amount);
    if(req.user.id===receiverId){
        return res.status(400).json({message:"Cannot transfer to yourself"});
    }
    const {data:sender}=await supabase
    .from("users")
    .select("*")
    .eq("id",req.user.id)
    .single();

    if(sender.balance<amount){
        return res.status(400).json({message:"Insufficient balance"});
    }
    const {data:receiver}=await supabase
    .from("users")
    .select("*")
    .eq("id",receiverId)
    .single();

    if(!receiver){
        return res.status(404).json({message:"Receiver not found"})
    }

    await supabase
    .from("users")
    .update({balance:sender.balance-amount})
    .eq("id",sender.id);

    await supabase
    .from("users")
    .update({balance:receiver.balance+amount})
    .eq("id",receiver.id);

    await supabase.from("transactions").insert([
        {
        sender_id:sender.id,
        receiver_id:receiver.id,
        amount,
        transaction_type:"debit"
        },
         {
        sender_id:sender.id,
        receiver_id:receiver.id,
        amount,
        transaction_type:"credit"
        },


]);
res.json({message:"Transfer successful"});
    
};
export const getStatement=async (req,res)=>{
    const {data}=await supabase
    .from("transactions")
    .select("*")
    .or(`sender_id.eq.${req.user.id},receiver_id.eq.${req.user.id}`);
    res.json(data);
};