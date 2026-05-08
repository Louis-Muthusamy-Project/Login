import dotenv from "dotenv";
dotenv.config();
import express from 'express';
import cors from "cors";
import mongoose from "mongoose";
import bcrypt from 'bcrypt';

const PORT = process.env.PORT || 5000;

const app = express();
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const connectDB=async()=>{
    try{
        await mongoose.connect('mongodb://localhost:27017');
        console.log("Connect")
    }
    catch{
        console.log("NOT Connect")
    }
};
connectDB();
const dbs = new mongoose.Schema({
  userName: String,
  userPassword: String
});
const Data = mongoose.model('Login Data', dbs);

app.post("/Signup", async (req, res) => {
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);

  const name = req.body.name;
  const find = await Data.findOne({ userName: name })
  if (!find) {
    const newData = new Data({  userName: name, userPassword: hashedPassword })
    newData.save()

      .then(() => {
        res.send({ message: "Login Successfully" });
      })
      .catch((err) => {
        res.send(err);
      })
  }
  else {
    res.send({ message: "User is Aldredy Exists" });
  }
});
app.listen(process.env.PORT,()=>{
    console.log("RUN")
})