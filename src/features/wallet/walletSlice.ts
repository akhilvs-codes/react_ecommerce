


import { createSlice } from "@reduxjs/toolkit";

type Transaction={
    type:"credit" | "debit",
    amount:number,
    date:string
}

const walletSlice = createSlice({
  name: "wallet",
  initialState: {
    balance: 1000,
    transactions: [] as Transaction[],
  },
  reducers: {
    addMoney: (state, action) => {
      state.balance += action.payload;
      state.transactions.push({ type: "credit", amount: action.payload,date:new Date().toLocaleString() });
    },
    deductMoney: (state, action) => {
      state.balance -= action.payload;
      state.transactions.push({ type: "debit", amount: action.payload,date:new Date().toLocaleString() });
    },
  },
});

export const { addMoney, deductMoney } = walletSlice.actions;
export default walletSlice.reducer;
