import { useSelector } from "react-redux"
import ProductsCart from "../../components/ProductCart";
import CartSummary from "../../components/CartSummary";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import type { RootState } from "../../app/store";



const CartPage = () => {

    const { items } = useSelector((state: RootState) => state.cart);
    const navigate = useNavigate()

    const proceedToCheckout = () => {
        items.length == 0 ? toast.error("Your cart is empty!") : navigate("/checkout")
    }

    return (
        <>

            <h1 className="text-2xl font-bold p-4  ml-6">Your Cart</h1>

            <div className="flex gap-10 p-16  justify-between">

                <div className="flex-1 w-2 p-15">

                    {items.length === 0 ? (
                        <p className="text-center text-gray-500 mt-10">
                            Your cart is empty.
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
                            {items.map(item => (
                                <ProductsCart key={item.id} product={item} />
                            ))}
                        </div>
                    )}

                </div>

                <CartSummary next={proceedToCheckout} nextButtonName="proceed to checkout"/>

            </div>
        </>
    );
};

export default CartPage;
