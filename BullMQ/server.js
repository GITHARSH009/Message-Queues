const express=require("express");
const redis=require("redis");
const app=express();
app.use(express.json());
const {Queue} =require("bullmq");

const SmsQueue= new Queue("SmsQueue");

const addToQueue=async ()=>{
    const otp =Math.floor(Math.random()*100);
    SmsQueue.add("newSms",{
        phoneNumber:"+1234567890",
        otp:otp,
        message: `Your otp is ${otp}`
    });
    console.log(`Message added to the queue with otp: ${otp}`);
}


async function getConnect(){
    const client=redis.createClient({
        host:"localhost",
        port:6379,
        pass:""
    });

    client.on("connect",()=>{
        console.log("Redis client connected");
    });
    client.on("error",(err)=>{
        console.error("Redis client error", err);
    });
    await client.connect();
}

getConnect();

app.get("/",(req,res)=>{
    res.send("Hello, Everyone!");
});

app.post("/addToQueue",async(req,res)=>{
    await addToQueue();
    res.send("Added to Sms Queue");
})

app.listen(8080,()=>{
    console.log("Server is listening on the porst 8080");
})