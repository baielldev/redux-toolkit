import { configureStore } from "@reduxjs/toolkit";
import { TodoSlice } from "./features/TodoSlice";
import { useDispatch, useSelector } from "react-redux";

export const store = configureStore({
  reducer: {
    todo: TodoSlice.reducer,
  },
});

export const useAppDispatch = () => useDispatch();
export const useAppSelector = () => useSelector();
