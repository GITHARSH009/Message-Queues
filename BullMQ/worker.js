const {Worker} =require("bullmq");

const smsWorker = new Worker("SmsQueue", async(task)=>{
    console.log("Processing the task",task.id);
    console.log("Task message is: ",task.data.message);
    await new Promise((res,rej)=>{
    console.log("Sending SMS...");
    setTimeout(()=>{
    res("SMS sent successfully");
    console.log("SMS sent successfully");
    },5*1000);
});
},{
    connection : {
        host:"localhost",
        port:6379,
    }
});

smsWorker.on("completed",(task)=>{
    console.log(`Task with the id of ${task.id} has beem completed`);
});

smsWorker.on("failed",(task,err)=>{
    console.log(`Task with the id of ${task.id} has failed because of the error: ${JSON.stringify(err.message)}`);
});
