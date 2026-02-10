import { useSelector } from "react-redux";
import type { RootState } from "../app/store";


const CartSummary = ({ next,nextButtonName }: { next: () => void, nextButtonName?: string }) => {

    const { items } = useSelector((state: RootState) => state.cart);

    const total = items.reduce(
        (sum, item) => sum + item.price,
        0
    );

    return (
        <>
            <div className="w-95 bg-gray-100 p-6 rounded-lg h-fit">
                <h2 className="text-lg font-bold mb-4">Order Summary</h2>

                <div className="flex justify-between mb-8 mt-10">
                    <span>Items:</span>
                    <span>{items.length}</span>
                </div>

                <div className="flex justify-between mb-2">
                    <span>Total:</span>
                    <span className="font-bold">${total.toFixed(2)}</span>
                </div>

                <button onClick={next} className="w-full bg-black text-white py-2 rounded">
                    {nextButtonName}
                </button>
            </div>
        </>
    )
}

export default CartSummary