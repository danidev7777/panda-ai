import axios from "axios";

const chatService = {
  chatGetAll: async () => {
    return await axios.get(`${import.meta.env.VITE_API_SERVER_URL}/chat`);
  },
  chatCreate: async (chat) => {
    console.log("Service chat: ", chat)
        return await axios.post(
      `${import.meta.env.VITE_API_SERVER_URL}/chat`,
      chat
    );
  },
  chatArchive: async (archived) => {
    console.log("Service archived: ", archived)
        return await axios.put(
      `${import.meta.env.VITE_API_SERVER_URL}/chat/archive`,
      { archived: archived }
    );
  },
};

export default chatService;
