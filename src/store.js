import { configureStore } from '@reduxjs/toolkit';
import apiSlice from './redux/apiSlice';

const store = configureStore({
  reducer: {
    api: apiSlice,
  },
});
export default store;
