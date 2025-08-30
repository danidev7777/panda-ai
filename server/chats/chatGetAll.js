import chatModel from "./chatModel.js";

const chatGetAll = async (req, res) => {

  // Validation goes here
  const chats = await chatModel.find();

  console.log("chat", chats);
  res.status(200).json({ message: "Success!", chats: chats });
};

export default chatGetAll;
