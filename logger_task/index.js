import dotenv from "dotenv";
dotenv.config();

import { request,response } from "express";
import express from "express";
import connection from "./conn.js";




const app=express();
app.use(express.json());

const port=process.env.PORT || 3000;

const db=connection;

app.get("/",(req=request,res=response)=>{

    return res.status(200).send({message:"Working"});
})


app.post('/activity', async (req = request, res = response) => {

    try {
        const { userId, action } = req.body;

        if (!userId || !action) { //checking for params
            return res.status(400).send({ status: false, message: "Missing required parameters" });
        }

        
        //inserting in DB
        const [queryResult] = await db.execute(
            "INSERT INTO activity (userId, action) VALUES(?, ?)",
            [userId, action]
        );

        if(queryResult.affectedRows!==1){
            return res.status(500).send({ status: false, message: "Failed to save activity." });
        }

        return res.status(200).send({ status: true, message: "Activity saved successfully" });

    } catch (err) {
        console.error("An error occurred while saving activity: ", err.message);
        return res.status(500).send({ status: false, message: "Some error occurred. Try again later" });
    }
});



app.get("/activity/:userId", async (req = request, res = response) => {

    try {
        const { userId } = req.params;

        if (!userId) { //checking for params
            return res.status(400).send({ status: false, message: "Missing required parameter userId" });
        }

        //getting from DB
        const [rows] = await db.query(
            "SELECT action, createdOn FROM activity WHERE userId = ? ORDER BY createdOn DESC LIMIT 10",
            [userId]
        );

        return res.status(200).send({ status: true, data: rows });

    } catch (err) {
        console.error("Some error occurred while getting activity for user:", err.message);
        return res.status(500).send({ status: false, message: "Could not get activity. Try again later" });
    }
});



app.get("/activity/:userId/summary",async(req=request,res=response)=>{

    try{

        const {userId}=req.params;

        if(!userId){ //checking for params
            return res.status(400).send({status:false,message:"Missing required parameter userId"});
        }

        //getting from DB
        const [rows]=await db.query(
            "SELECT action,COUNT(action) as action_count FROM activity WHERE userId=? GROUP BY action",[userId]
        );

        return res.status(200).send({status:true,summary:rows});
    }catch(err){

        console.error("An error occured while getting summary : ",err.message);
        return res.status(500).send({status:false,message:"Could not get summary. Try again later"});
    }
})
app.listen(port,()=>{

    console.log(`App running on port : ${port}`);
})


export default app;
