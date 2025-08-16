import express,{request,response} from "express";
import cors from "cors";
import { Server } from "socket.io";
import http from "http";

import connectMongo from "./mongo.js";
import Message from "./schema.js";

connectMongo();
const app=express();
app.use(cors({
  origin: "*",
  methods: [ "POST"],
}));
app.use(express.json());

const server=http.createServer(app);
const io=new Server(server,{
    cors:{
        origin:"*",
        methods:["GET","POST"]
    }
})
const port=process.env.PORT || "5001";



io.on("connection", async (socket) => {
  console.log(`New client connected: ${socket.id}`);

  socket.on("join", async () => {
    try {
      const recentMessages = await Message.find()
        .sort({ createdAt: -1 })
        .limit(20)
        .lean();

      socket.emit("init messages", recentMessages.reverse());
    } catch (err) {
      console.error("Error fetching messages:", err.message);
    }
  });

  socket.on("disconnect", () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});



app.get("/",(req=request,res=response)=>{

    return res.status(200).send({status:true,message:"Working"});
});


app.post("/message",async(req,res)=>{

    try{    

        const {userId,text}=req.body;

        if(!userId || !text){
            return res.status(400).send({status:false,message:"Missing required parameters userId or text"});
        }

        //saving in mongodb
        const savedMessage = await Message.create({
            userId,
            text,
            sentiment: "pending"
        });


        io.emit('message added',savedMessage);

        //check for sentiment
        setTimeout(async()=>{

            try{

                let sentiment="neutral";
                const lowerText=text.toLowerCase();
                if(lowerText.indexOf("happy")!==-1 || lowerText.indexOf("love")!==-1 || lowerText.indexOf("great")!==-1 || lowerText.indexOf("perfect")!==-1 || lowerText.indexOf("good")!==-1){
                    sentiment="positive";
                }else if (lowerText.indexOf("sad")!==-1 || lowerText.indexOf("bad")!==-1 || lowerText.indexOf("angry")!==-1){
                    sentiment="negative"
                }


                //updating in message
                const updatedMessage = await Message.findByIdAndUpdate(
                    savedMessage._id,
                    { sentiment },
                    { new: true }
                );

                if (updatedMessage) {
                    io.emit("sentiment updated", updatedMessage);
                }
            }catch(err){
                console.error("Error updating sentiment:", err.message);
            }
        },3000);

        return res.status(201).send({status:true,data:savedMessage})
    }catch(err){
        console.error("An error occured while posting message : ",err.message);
        return res.status(500).send({status:false,message:"Could not send message.Try again later"});
    }
})


server.listen(port,()=>{

    console.log(`App running on port : ${port}`);
})