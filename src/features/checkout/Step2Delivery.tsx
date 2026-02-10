const Step2Delivery = ({ formData, setFormData, next, back }) => {
  return (
    <div>
      <textarea
        placeholder="Delivery Address"
        value={formData.deliveryAddress}
        onChange={e =>
          setFormData({...formData, deliveryAddress: e.target.value})
        }
        className="border p-2 mb-4 w-full"
      />

      <button onClick={back} className="mr-2">Back</button>
      <button onClick={next} className="bg-black text-white px-4 py-2 rounded">
        Next
      </button>
    </div>
  );
};

export default Step2Delivery;
