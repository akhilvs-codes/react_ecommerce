import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { FormData } from "./CheckoutPage";

const Step4Review = ({ formData, back }:{formData:FormData,back:()=>void}) => {


  const cart = useSelector((state: RootState) => state.cart.items);
  const wallet = useSelector((state: RootState) => state.wallet.balance.toFixed(2));

  const total = cart.reduce((sum, item) => sum + item.price, 0);



  return (
    <div className="w-1/2  bg-white border-2   border-gray-200 rounded-xl p-6 shadow">

      <h2 className="text-xl font-semibold mb-4">Review Order</h2>

      <div className="space-y-2 text-sm">
        <p><b>Name:</b> {formData.name}</p>
        <p><b>Email:</b> {formData.email}</p>
        <p><b>Mobile:</b> {formData.mobile}</p>
        <p><b>Delivery:</b> {formData.delivery.street}, {formData.delivery.city}, {formData.delivery.district}, {formData.delivery.state}, {formData.delivery.pin}</p>
        <p><b>Billing:</b> {formData.billing.street}, {formData.billing.city}, {formData.billing.district}, {formData.billing.state}, {formData.billing.pin}</p>
      </div>

      <div className="border-t my-4"></div>

      <h3 className="font-semibold mb-2">Items</h3>

      {cart.map(item => (
        <div key={item.id} className="flex justify-between text-sm mb-1">
          <span>{item.title.slice(0, 20)}</span>
          <span>${item.price}</span>
        </div>
      ))}

      <div className="flex justify-between font-bold mt-3 text-lg">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <div className="flex justify-between text-sm text-gray-600 mt-1">
        <span>Wallet Balance</span>
        <span>${wallet}</span>
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={back}
          className="px-4 py-2 border rounded text-white"
        >
          Back
        </button>

        
      </div>

    </div>
  );
};

export default Step4Review;
