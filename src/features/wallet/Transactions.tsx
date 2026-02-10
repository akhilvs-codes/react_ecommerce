import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";




const Transactions=()=>{

    const {transactions } = useSelector( (state: RootState) => state.wallet);

    return (
        <>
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
                                className={`font-bold ${t.type === "credit" ? "text-green-600" : "text-red-600"
                                    }`}
                            >
                                {t.type === "credit" ? "+" : "-"}${t.amount}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}


export default Transactions