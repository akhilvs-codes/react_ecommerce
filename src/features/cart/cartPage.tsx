import { useSelector } from "react-redux"
import ProductsCart from "../../components/ProductCart";
import { useNavigate, useRoutes } from "react-router-dom";



const CartPage = () => {

  const { items } = useSelector(state => state.cart);

  const total = items.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const navigate=useNavigate()
  return (
    <>

      <h1 className="text-2xl font-bold p-4  ml-6">Your Cart</h1>

      <div className="flex gap-10 p-16  justify-between">

        <div className="flex-1">

          {items.length === 0 ? (
              <p className="text-center text-gray-500 mt-10">
              Your cart is empty.
            </p>
          ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map(item => (
                <ProductsCart key={item.id} product={item} />
              ))}
            </div>
          )}

        </div>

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

          <button onClick={()=>navigate("/checkout")} className="w-full bg-black text-white py-2 rounded">
            Proceed to Checkout
          </button>
        </div>

      </div>
    </>
  );
};

export default CartPage;
