import chatModel from "./chatModel.js";

const chatArchived = async (req, res) => {
  const { archived } = req.body;
  console.log("archived", archived, req.body)
  try {
    const updateChats = await chatModel.updateMany(
      { _id: { $in: archived } },
      { $set: { isArchived : true } }
   )

    console.log("updateChat: ", updateChats)
    const chats = await chatModel.find();
    // API response
    res.status(200).json({ success: true, chats: chats });
  } catch (err) {
    console.log(err);
    res.status(500).send(err);
  }
};

export default chatArchived;
