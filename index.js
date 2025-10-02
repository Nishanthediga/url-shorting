const express=require("express")
const {connectDB}=require('./connection')
const urlRoute=require('./routes/url')
const app=express();
const PORT=8001
app.use(express.json())

connectDB("mongodb://127.0.0.1:27017/short-url")
.then(()=>console.log("MongoDB connected sucessfully"))

app.use('/url',urlRoute)

app.listen(PORT,()=>console.log(`Server started at port ${PORT}`))