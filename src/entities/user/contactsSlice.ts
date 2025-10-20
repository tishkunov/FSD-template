import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { User } from "./model/types"; // поправь путь, если у тебя другой
import { api_client } from "@/shared/api/client";
import { API_ENDPOINTS } from "@/shared/config/api";

export const fetchContacts = createAsyncThunk<User[]>(
  "contacts/fetchContacts",
  async () => {
    return api_client.get<User[]>(API_ENDPOINTS.contacts.list);
  }
);

type ContactsState = {
  items: User[];
  loading: boolean;
  error: string | null;
};

const initialState: ContactsState = {
  items: [],
  loading: false,
  error: null,
};

const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContacts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ошибка";
      });
  },
});

export default contactsSlice.reducer;
