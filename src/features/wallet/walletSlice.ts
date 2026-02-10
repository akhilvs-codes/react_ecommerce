


import { createSlice } from "@reduxjs/toolkit";

type Transaction={
    type:"ADD" | "PAY",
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
      state.transactions.push({ type: "ADD", amount: action.payload,date:new Date().toLocaleString() });
    },
    deductMoney: (state, action) => {
      state.balance -= action.payload;
      state.transactions.push({ type: "PAY", amount: action.payload,date:new Date().toLocaleString() });
    },
  },
});

export const { addMoney, deductMoney } = walletSlice.actions;
export default walletSlice.reducer;
