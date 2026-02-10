import { useEffect, useState } from "react";
import AddressForm from "./Addressform";
import type { FormData } from "./CheckoutPage";


const Step3Billing = ({ formData, setFormData, back }: { formData: FormData, setFormData: React.Dispatch<React.SetStateAction<FormData>>, back: () => void }) => {
    const [sameAsDelivery, setSameAsDelivery] = useState(false);

    const handle = (field: string, val: string) => {
        setFormData(prev => {
            return { ...prev, billing: { ...prev.billing, [field]: val } }
        })
    }

    useEffect(() => {
        console.log("data");
        if (sameAsDelivery) {

            setFormData(prev => ({ ...prev, billing: { ...prev.delivery } }))
        }
    }, [sameAsDelivery])

    return (
        <>
            <div className="w-1/2">
                <AddressForm
                    title="Billing Address"
                    value={!sameAsDelivery ? formData.billing : formData.delivery}
                    handle={handle}
                    disabled={sameAsDelivery}

                />
                <label className="flex items-center gap-2 ml-2 ">
                    <input
                        type="checkbox"
                        checked={sameAsDelivery}
                        onChange={() => setSameAsDelivery(!sameAsDelivery)}
                    />
                    Billing same as delivery
                </label>
                <button
                    onClick={back} className="mt-1 ml-1 border rounded text-white">Back</button>
            </div>
        </>
    );
};






export default Step3Billing;
