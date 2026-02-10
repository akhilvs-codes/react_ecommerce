import { useDispatch, useSelector } from "react-redux";
import { deductMoney } from "../wallet/walletSlice";
import type { RootState } from "../../app/store";

const Step4Review = ({ formData, back }) => {
  const dispatch = useDispatch();

  const cart = useSelector((state: RootState) => state.cart.items);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const placeOrder = () => {
    dispatch(deductMoney(total));
    alert("Order placed!");
  };

  return (
    <div>
      <h2 className="font-bold mb-2">Review</h2>

      <p>Name: {formData.name}</p>
      <p>Email: {formData.email}</p>
      <p>Delivery: {formData.deliveryAddress}</p>
      <p>Billing: {formData.billingAddress}</p>

      <h3 className="mt-4 font-bold">Total: ${total}</h3>

      <button onClick={back} className="mr-2">Back</button>

      <button
        onClick={placeOrder}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Place Order
      </button>
    </div>
  );
};

export default Step4Review;
