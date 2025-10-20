import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api_client } from "@/shared/api/client";
import { API_ENDPOINTS } from "@/shared/config/api";

type SendMoneyResponse = { success: boolean; to: number; amount: number };
type SendMoneyPayload = { to: number; amount: number };

export const sendMoney = createAsyncThunk<SendMoneyResponse, SendMoneyPayload>(
  "sendMoney/send",
  async (payload) => {
    return api_client.post<SendMoneyResponse>(
      API_ENDPOINTS.money.send,
      payload
    );
  }
);

const sendMoneySlice = createSlice({
  name: "sendMoney",
  initialState: { status: null as null | "success" | "error", loading: false },
  reducers: {
    resetStatus: (state) => {
      state.status = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMoney.pending, (state) => {
        state.loading = true;
        state.status = null;
      })
      .addCase(sendMoney.fulfilled, (state) => {
        state.loading = false;
        state.status = "success";
      })
      .addCase(sendMoney.rejected, (state) => {
        state.loading = false;
        state.status = "error";
      });
  },
});

export const { resetStatus } = sendMoneySlice.actions;
export default sendMoneySlice.reducer;


// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { api_client } from "@/shared/api/client";

// export const sendMoney = createAsyncThunk(
//   "sendMoney/send",
//   async ({ to, amount }: { to: number; amount: number }) => {
//     const res = await api_client.post("/send-money", { to, amount });
//     return res;
//   }
// );

// const sendMoneySlice = createSlice({
//   name: "sendMoney",
//   initialState: { status: null as null | "success" | "error", loading: false },
//   reducers: {
//     resetStatus: (state) => {
//       state.status = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(sendMoney.pending, (state) => {
//         state.loading = true;
//         state.status = null;
//       })
//       .addCase(sendMoney.fulfilled, (state) => {
//         state.loading = false;
//         state.status = "success";
//       })
//       .addCase(sendMoney.rejected, (state) => {
//         state.loading = false;
//         state.status = "error";
//       });
//   },
// });

// export const { resetStatus } = sendMoneySlice.actions;
// export default sendMoneySlice.reducer;
