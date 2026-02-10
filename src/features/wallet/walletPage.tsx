


import { useDispatch, useSelector } from "react-redux";
import { addMoney } from "./walletSlice";
import { useState } from "react";
import type { RootState } from "../../app/store";
import Transactions from "./Transactions";

const WalletPage = () => {
    const dispatch = useDispatch();
    const { balance } = useSelector((state: RootState) => state.wallet);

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
                    <p className="text-3xl font-bold mt-2">${balance.toFixed(2)}</p>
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

        <Transactions/>

        </div>
    );
};

export default WalletPage;
