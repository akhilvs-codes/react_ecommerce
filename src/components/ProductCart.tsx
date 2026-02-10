import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../app/store"
import { addToCart, removeFromCart } from "../features/cart/cartSlice"
import toast from "react-hot-toast"
import type { Product } from "../features/products/productSlice"




const ProductsCart = ({ product }:{product:Product}) => {

    const cart = useSelector((state: RootState) => state.cart)
    const dispatch = useDispatch()
    const cartHandler = (product: any) => {
        console.log("cart");

        if (cart.items.find(item => item.id == product.id)) {
            dispatch(removeFromCart(product))
            toast.success("item removed from cart");
        } else {
            dispatch(addToCart(product))
            toast.success("item added to cart");
        }
    }

    return (
        <>
            <div
                className="border rounded-lg p-6 shadow flex flex-col border-gray-200  bg-gray-50 hover:bg-gray-100 duration-100"
            >
                <img
                    src={product.image}
                    className="h-40 mx-auto object-contain"
                />

                <h3 className="text-sm font-semibold mt-2">
                    {product.title}
                </h3>

                <p className="font-bold mt-1">${product.price}</p>

                <button
                    onClick={() => cartHandler(product)}
                    className="mt-auto w-full text-white py-1 rounded"
                >
                    {cart.items.find(item => item.id == product.id) ? "Remove from Cart" : "Add to Cart "}
                </button>
            </div>

        </>
    )
}

export default ProductsCart