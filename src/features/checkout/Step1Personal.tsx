const Step1Personal = ({ formData, setFormData, next }) => {
  return (
    <div>
      <input
        placeholder="Name"
        value={formData.name}
        onChange={e => setFormData({...formData, name: e.target.value})}
        className="border p-2 mb-2 w-full"
      />

      <input
        placeholder="Email"
        value={formData.email}
        onChange={e => setFormData({...formData, email: e.target.value})}
        className="border p-2 mb-2 w-full"
      />

      <input
        placeholder="Mobile"
        value={formData.mobile}
        onChange={e => setFormData({...formData, mobile: e.target.value})}
        className="border p-2 mb-4 w-full"
      />

      <button onClick={next} className="bg-black text-white px-4 py-2 rounded">
        Next
      </button>
    </div>
  );
};

export default Step1Personal;
