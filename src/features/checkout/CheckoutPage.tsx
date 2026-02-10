


import { useState } from "react";
import Step1Personal from "./Step1Personal";
import Step2Delivery from "./Step2Delivery";
import Step3Billing from "./Step3Billing";
import Step4Review from "./Step4Review";

const CheckoutPage = () => {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    deliveryAddress: "",
    billingAddress: "",
  });

  const next = () => setStep(prev => prev + 1);
  const back = () => setStep(prev => prev - 1);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      {step === 1 && (
        <Step1Personal formData={formData} setFormData={setFormData} next={next} />
      )}

      {step === 2 && (
        <Step2Delivery formData={formData} setFormData={setFormData} next={next} back={back} />
      )}

      {step === 3 && (
        <Step3Billing formData={formData} setFormData={setFormData} next={next} back={back} />
      )}

      {step === 4 && (
        <Step4Review formData={formData} back={back} />
      )}
    </div>
  );
};

export default CheckoutPage;
