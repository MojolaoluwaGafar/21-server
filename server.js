require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors")



app.use(cors());
app.use(express.json());



app.get("/", (req,res)=>{
    res.status(200).json({success : true, message:"21 WEBSERVER"})
});

app.use("/api/auth", require("./Routes/auth"));



const startServer = async () => {
    try {
        // await mongoose.connect(process.env.MONGO_URI);
        // console.log("MongoDB connected");
        app.listen(5000, ()=>{
            console.log(`Server running on port : 5000`);      
        })
    } catch (error) {
      console.log(error);
        
    }
}
startServer()

//error route
app.use((req,res)=>{
    res.status(401).json({success: false, message: "ROUTE NOT FOUND" })
})