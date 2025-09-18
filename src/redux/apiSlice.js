import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchData = createAsyncThunk(
  "api/fetchData",
  async (_, thunkAPI) => {
    // <-- add `_` as the first argument
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      signal: thunkAPI.signal,
    });
    return await response.json();
  }
);

const apiSlice = createSlice({
  name: "apiSlice",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.error = null;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Request canceled or failed";
      });
  },
});
export default apiSlice.reducer;
