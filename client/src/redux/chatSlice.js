import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import chatService from "./chatService";

const initialState = {
  loading: false,
  chat: {
    model: "",
    question: "",
    answer: "",
    timestamp: "",
    isArchived: false,
  },
  chats: [],
};

export const chatCreate = createAsyncThunk("chats/create", async (chat) => {
  console.log("redux chatCreate chat", chat);
  const response = await chatService.chatCreate(chat);
  console.log(response);
  return response.data;
});

export const chatAll = createAsyncThunk("chats/getAll", async () => {
  console.log("redux getAll chat");
  const response = await chatService.chatGetAll();
  console.log(response);
  return response.data;
});
export const chatArchive = createAsyncThunk(
  "chats/update",
  async (archived) => {
    console.log("redux Archive chat", archived);
    const response = await chatService.chatArchive(archived);
    console.log(response);
    return response.data;
  }
);

export const chatSlice = createSlice({
  name: "chats",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Create a chat
      .addCase(chatCreate.pending, (state, action) => {
        console.log("chatSlice chatCreate.pending", action.payload);
        state.loading = true;
      })
      .addCase(chatCreate.fulfilled, (state, action) => {
        console.log("chatSlice chatCreate.fulfilled", action.payload.chats);
        state.loading = false;
        state.chats = action.payload.chats;
      })
      .addCase(chatCreate.rejected, (state, action) => {
        console.log("chatSlice chatCreate.rejected", action.payload);
        state.loading = false;
      })

      //  Get All Chats
      .addCase(chatAll.pending, (state, action) => {
        console.log("chatSlice chatAll.pending", action.payload);
        state.loading = true;
      })
      .addCase(chatAll.fulfilled, (state, action) => {
        console.log("chatSlice chatAll.fulfilled", action.payload.chats);
        state.loading = false;
        state.chats = action.payload.chats;
      })
      .addCase(chatAll.rejected, (state, action) => {
        console.log("chatSlice chatAll.rejected", action.payload);
        state.loading = false;
      })
      // Create a chat
      .addCase(chatArchive.pending, (state, action) => {
        console.log("chatSlice chatArchive.pending", action.payload);
        state.loading = false;
      })
      .addCase(chatArchive.fulfilled, (state, action) => {
        console.log("chatSlice chatArchive.fulfilled", action.payload.chats);
        state.loading = false;
        state.chats = action.payload.chats;
      })
      .addCase(chatArchive.rejected, (state, action) => {
        console.log("chatSlice chatArchive.rejected", action.payload);
        state.loading = false;
      });
  },
});
export default chatSlice.reducer;
