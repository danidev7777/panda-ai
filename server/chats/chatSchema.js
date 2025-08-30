import mongoose from "mongoose";


const { Schema } = mongoose;

const chatSchema = new Schema({
  model: String,
  question: String,
  answer: String,
  timestamp: String,
  isArchived:Boolean
});

export default chatSchema;
