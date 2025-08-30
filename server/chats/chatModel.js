import mongoose, { mongo } from 'mongoose';
import chatSchema from './chatSchema.js'

chatSchema.set("toJSON", {
  transform: (doc, ret, options) => {
    ret.id = ret._id
    delete ret._id
    delete ret._v
    ret.date = new Intl.DateTimeFormat('en-US').format(new Date())
   
  }
})

const chatModel = mongoose.model("chat", chatSchema);

export default chatModel