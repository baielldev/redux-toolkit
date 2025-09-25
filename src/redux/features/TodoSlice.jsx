import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  todo: [],
  isLoading: false,
  error: "",
};

const API = "https://api-crud.elcho.dev/api/v1/324af-d67d7-f25ea/rtk";

export const getReq = createAsyncThunk("todo/get", async () => {
  try {
    const responseGet = await axios.get(API);
    return responseGet.data.data;
  } catch (error) {
    console.log(error);
  }
});

export const postReq = createAsyncThunk("todo/post", async (newProduct) => {
  try {
    const responsePost = await axios.post(API, newProduct);
    return responsePost.data;
  } catch (error) {
    console.log(error);
  }
});

export const deleteReq = createAsyncThunk("todo/delete", async (id) => {
  try {
    const responseDelete = await axios.delete(`${API}/${id}`);
    return responseDelete.data;
  } catch (error) {
    console.log(error);
  }
});

export const TodoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getReq.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getReq.fulfilled, (state, action) => {
        state.todo = action.payload;
        state.isLoading = false;
      })
      .addCase(getReq.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      .addCase(postReq.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(postReq.fulfilled, (state, action) => {
        state.todo.push(action.payload);
        state.isLoading = false;
      })
      .addCase(postReq.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      .addCase(deleteReq.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteReq.fulfilled, (state, action) => {
        state.todo = state.todo.filter(
          (item) => item._id !== action.payload._id
        );
        state.isLoading = false;
      })
      .addCase(deleteReq.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export default TodoSlice.reducer;
