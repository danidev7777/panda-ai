import express from "express"
import chatCreate from "./chatCreate.js"
import chatGetAll from "./chatGetAll.js"
import chatArchived from "./chatArchive.js"

const chatRouter = express.Router()

// Create chat 
chatRouter.post("/", chatCreate)
// Create chat 
chatRouter.put("/archive", chatArchived)
// Read all chats
chatRouter.get("/", chatGetAll)







export default chatRouter
