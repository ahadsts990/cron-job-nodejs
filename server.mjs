import express from "express"
import cron from "node-cron"

const app = express()

const logMessage = () => {
    console.log('Cron job executed at:', new Date().toLocaleString());
}

// astericks donate time here
cron.schedule('* * * * * *', () => {
    logMessage();
});

// *    *    *    *    *    *  
// │    │    │    │    │    │  
// │    │    │    │    │    └─── Seconds (0-59)  
// │    │    │    │    └──────── Minutes (0-59)  
// │    │    │    └──────────── Hours (0-23)  
// │    │    └───────────────── Day of the Month (1-31)  
// │    └────────────────────── Month (1-12)  
// └─────────────────────────── Day of the Week (0-7) (Sunday = 0 or 7)

app.get("/", (req, res) => res.send("hello"))

app.listen(5002, () => console.log("server is running"))
