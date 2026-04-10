import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { umkApi } from "../../api/api";

export const getUmk = createAsyncThunk("getUmk", async (_, { rejectWithValue }) => {
  try {
    const res = await fetch(umkApi);
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    return await res.json();
  } catch (e) {
    return rejectWithValue(e.message);
  }
});


export const createUmk = createAsyncThunk("umk/create", async (payload, { rejectWithValue }) => {
  try {
    const res = await fetch(umkApi, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        createdAt: new Date().toISOString(),
      }),
    });
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    return await res.json();
  } catch (e) {
    return rejectWithValue(e.message);
  }
});

export const updateUmk = createAsyncThunk("umk/update", async ({ id, updatedData }, { rejectWithValue }) => {
  try {
    const res = await fetch(`${umkApi}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    });
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    return await res.json();
  } catch (e) {
    return rejectWithValue(e.message);
  }
});

export const deleteUmk = createAsyncThunk("umk/delete", async (id, { rejectWithValue }) => {
  try {
    const res = await fetch(`${umkApi}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    return id;
  } catch (e) {
    return rejectWithValue(e.message);
  }
});

const umkSlice = createSlice({
  name: "umk",
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getUmk.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(getUmk.fulfilled, (s, a) => { s.loading = false; s.items = a.payload; })
      .addCase(getUmk.rejected, (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(createUmk.fulfilled, (s, a) => { s.items.unshift(a.payload); })
      .addCase(updateUmk.fulfilled, (s, a) => {
        const i = s.items.findIndex(x => x.id === a.payload.id);
        if (i !== -1) s.items[i] = a.payload;
      })
      .addCase(deleteUmk.fulfilled, (s, a) => {
        s.items = s.items.filter(x => x.id !== a.payload);
      });
  }
});

export default umkSlice.reducer;