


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
                    />

                    <button
                        onClick={addMoneyHandler}
                        className="bg-black text-white px-4 py-2 rounded"
                    >
                        Add Money
                    </button>
                </div>
            </div>

            <div className="h-96 overflow-auto w-96 bg-gray-50 p-4 rounded">
                <h2 className="text-lg font-bold mb-2">Transactions</h2>

                {transactions.map((t, i) => (
                    <div key={i} className="flex justify-between border-b py-2">
                        <span>{t.type}</span>
                        <span>${t.amount}</span>
                        <span>{t.date}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WalletPage;
