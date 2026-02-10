
import { useState } from "react";
import Step1Personal from "./Step1Personal";
import Step2Delivery from "./Step2Delivery";
import Step3Billing from "./Step3Billing";
import Step4Review from "./Step4Review";
import CartSummary from "../../components/CartSummary";
import { deductMoney } from "../wallet/walletSlice";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import toast from "react-hot-toast";
import { removeAllFromCart } from "../cart/cartSlice";
import { useNavigate } from "react-router-dom";


export type FormData = {
    name: string;
    email: string;
    mobile: string;
    delivery: {
        street: string,
        city: string,
        district: string,
        state: string,
        pin: string,
    },
    billing: {
        street: string,
        city: string,
        district: string,
        state: string,
        pin: string,
    }
}


const CheckoutPage = () => {
    const [step, setStep] = useState(1);



    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        mobile: "",
        delivery: {
            street: "",
            city: "",
            district: "",
            state: "",
            pin: "",
        },
        billing: {
            street: "",
            city: "",
            district: "",
            state: "",
            pin: "",
        }
    });

    // const next = () => setStep(prev => prev + 1);


    const next = () => {
        if (step == 1) {
            const { name, email, mobile } = formData;
            if (!name || !email || !mobile) {
                toast.error("Please fill all personal details");
                return;
            }
            setStep(prev => prev + 1);
        }
        if (step === 2) {
            const { street, city, district, state, pin } = formData.delivery;
            if (!street || !city || !district || !state || !pin) {
                toast.error("Please fill all delivery details");

                return;
            }
            setStep(prev => prev + 1);
        }
        if (step === 3) {
            const { street, city, district, state, pin } = formData.billing;
            if (!street || !city || !district || !state || !pin) {
                toast.error("Please fill all billing details");
                return;
            }
            setStep(prev => prev + 1);
        }
    }


    const back = () => setStep(prev => prev - 1);
    const dispatch = useDispatch()
    const cart = useSelector((state: RootState) => state.cart.items);
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const wallet = useSelector((state: RootState) => state.wallet.balance);
    const navigate=useNavigate()

    const placeOrder = () => {
        if (wallet < total) {
            toast.error("Not enough wallet balance");
            return;
        }

        dispatch(deductMoney(total));
        dispatch(removeAllFromCart())
        navigate("/")
        toast.success("Order placed!");
    };

    return (
        <div className=" p-10 ">
            <h1 className="text-2xl font-bold mb-4">Checkout</h1>
            <div className=" w-full flex gap-32 ml-14 mt-10">


                {step === 1 && (
                    <Step1Personal formData={formData} setFormData={setFormData}  />
                )}

                {step === 2 && (
                    <Step2Delivery formData={formData} setFormData={setFormData} back={back} />
                )}

                {step === 3 && (
                    <Step3Billing formData={formData} setFormData={setFormData} back={back} />
                )}

                {step === 4 && (
                    <>
                        <Step4Review formData={formData} back={back} />
                        <CartSummary next={placeOrder} nextButtonName="place order" />
                    </>
                )}
                {step !== 4 && (
                    <CartSummary next={next} nextButtonName="continue" />
                )}

            </div>
        </div>
    );
};

export default CheckoutPage;
