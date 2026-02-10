import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import type { RootState } from "../app/store"


const Header = () => {

    const cartItems = useSelector((state: RootState) => state.cart.items)
    return (
        <>

            <header className=" bg-black text-white px-6 py-4 flex justify-between items-center max-w-920 ">

                <Link to="/" className="text-xl font-bold">
                    MyStore
                </Link>


                <div className="flex gap-6 items-center">

                    <Link to="/" className="hover:text-gray-300">
                        Products
                    </Link>

                    <Link to="/wallet" className="hover:text-gray-300">
                        Wallet
                    </Link>

                    <Link to="/cart" className="relative hover:text-gray-300">
                        Cart

                        {cartItems.length > 0 && (
                            <span className="ml-2 bg-red-500 text-xs px-2 py-1 rounded-full">
                                {cartItems.length}
                            </span>
                        )}
                    </Link>

                </div>
            </header>
        </>
    )
}

export default Header