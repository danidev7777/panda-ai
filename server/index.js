import "dotenv/config"
import express from "express"
import mongoose from "mongoose"
import cors from 'cors'
import chatRouter from "./chats/index.js";



const app = express()
app.use(cors())
app.use(express.json())
app.disable('x-powered-by')

const port = 8222

app.use(cors())

app.use("/chat", chatRouter)


app.get("/", (req, res) => {
  res.send("Hello World!");
});


app.all("/", (req, res) => {
  res.status(404).json({
    success: false,
    data: "404",
  });
});

try {
  const mongoURL = process.env.MONGODB_URL || ""
  await mongoose.connect(mongoURL)
  console.log(`AI UI connected to database ${mongoURL}`)

  app.listen(port, () => {
    console.log(`AI UI app listening on port ${port}`)
  })
}
catch(err) {
  console.log(err)
}

