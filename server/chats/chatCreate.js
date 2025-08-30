import chatModel from "./chatModel.js";
import axios from "axios";

const chatCreate = async (req, res) => {
  const { model, prompt } = req.body;
  // console.log("model", model, "prompt", prompt);

  // const message =
  //   "My website is called XYZ, I sell XYZ answer the following question from the perepective of  ";

  // const prompt = message + question;

  const response = await axios.post(`${process.env.OLLAMA_API}`, {
    model,
    prompt,
  });

  let responseText = "";
  const responseLines = response.data.split("\n");
  for (const d of responseLines) {
    try {
      const obj = JSON.parse(d);
      console.log(obj.response);
      responseText += obj.response;
    } catch (err) {
      // Do nothing but log
      console.log(err);
    }
  }
  console.log("responseText", responseText);

  const chat = await chatModel.create({
    model,
    question: prompt,
    answer: responseText,
    timestamp: new Date(),
    isArchived: false,
  });

  const chats = await chatModel.find();
  
  res.status(200).json({ chats: chats });
};

export default chatCreate;
