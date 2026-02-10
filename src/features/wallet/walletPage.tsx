


import { useDispatch, useSelector } from "react-redux";
import { addMoney } from "./walletSlice";
import { useState } from "react";
import type { RootState } from "../../app/store";

const WalletPage = () => {
    const dispatch = useDispatch();
    const { balance, transactions } = useSelector(
        (state: RootState) => state.wallet
    );

    const [amount, setAmount] = useState("");

    const addMoneyHandler = () => {
        const value = Number(amount);
        if (value > 0) {
            dispatch(addMoney(value));
            setAmount("");
        }
    };

    return (
        <div className="p-8 w-full mx-auto flex justify-around">
            <div className="">
                <h1 className="text-2xl font-bold mb-4">Wallet</h1>

                <div className="bg-gray-100 p-6 rounded mb-6">
                    <h2 className="text-xl font-semibold">Balance</h2>
                    <p className="text-3xl font-bold mt-2">${balance}</p>
                </div>

                <div className="flex gap-2 mb-6">
                    <input
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Enter amount"
                        className="border p-2 rounded w-40"
                        type="number"
                    />

                    <button
                        onClick={addMoneyHandler}
                        className="bg-black text-white px-4 py-2 rounded"
                    >
                        Add Money
                    </button>
                </div>
            </div>

         <div className="h-screen overflow-auto w-96 bg-white shadow-lg p-4 rounded-xl">
  <h2 className="text-lg font-bold mb-4">Transactions</h2>

  <div className="space-y-3">
    {transactions.map((t, i) => (
      <div
        key={i}
        className="flex justify-between items-center bg-gray-50 p-3 rounded-lg hover:shadow transition"
      >
        <div>
          <p className="font-semibold capitalize">{t.type}</p>
          <p className="text-xs text-gray-500">{t.date}</p>
        </div>

        <p
          className={`font-bold ${
            t.type === "credit" ? "text-green-600" : "text-red-600"
          }`}
        >
          {t.type === "credit" ? "+" : "-"}${t.amount}
        </p>
      </div>
    ))}
  </div>
</div>

        </div>
    );
};

export default WalletPage;
