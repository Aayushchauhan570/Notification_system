import express from "express";
import router from "./routes/notificationRoute.js"

const app = express();
app.use(express.json());

app.use('/', router);

app.listen(8080, () =>{
    console.log("server is running pn port http://localhost:8080");
})