import AddressForm from "./Addressform";
import type { FormData } from "./CheckoutPage";


const Step2Delivery = ({ formData, setFormData ,back}:{formData: FormData,setFormData: React.Dispatch<React.SetStateAction<FormData>>,back: () => void}) => {

const handle = (field:string, val:string) => {
  setFormData(prev =>{
    return {...prev, delivery:{...prev.delivery,[field]:val}}})
  }
  return (
    <div className="w-1/2">

    <AddressForm
      title="Delivery Address"
      value={formData.delivery}
      handle={handle}
      />
        <button
          onClick={back} className=" mt-1 ml-1 border rounded text-white">Back</button>
      </div>
  );
};



export default Step2Delivery;
