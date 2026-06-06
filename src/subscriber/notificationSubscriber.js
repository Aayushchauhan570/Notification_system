import { subscriber } from "../redis/redisClient.js";

subscriber.subscribe("notification", (error) => {
    if(error){
        console.log(error);
    }
    console.log("subscribed successfully");
})

subscriber.on("message", (channel, message) => {
    console.log(`received on ${channel} : ${message}`)
})