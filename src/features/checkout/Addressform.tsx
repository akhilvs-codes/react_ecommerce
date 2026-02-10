const AddressForm = ({ title, value, handle, disabled = false }:{
    title:string,
    value:{street:string, city:string, district:string, state:string, pin:string},
    handle:(field:string,val:string)=>void,
    disabled?:boolean
}) => {
 
   
    
  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          placeholder="House / Street"
          value={value.street}
          disabled={disabled}
          onChange={e => handle("street", e.target.value)}
          className="border rounded-md p-2"
        />

        <input
          placeholder="City"
          value={value.city}
          disabled={disabled}
          onChange={e => handle("city", e.target.value)}
          className="border rounded-md p-2"
        />

        <input
          placeholder="District"
          value={value.district}
          disabled={disabled}
          onChange={e => handle("district", e.target.value)}
          className="border rounded-md p-2"
        />

        <input
          placeholder="State"
          value={value.state}
          disabled={disabled}
          onChange={e => handle("state", e.target.value)}
          className="border rounded-md p-2"
        />

        <input
          placeholder="PIN Code"
          value={value.pin}
          disabled={disabled}
          onChange={e => handle("pin", e.target.value)}
          className="border rounded-md p-2 md:col-span-2"
        />
      </div>
    </div>
  );
};

export default AddressForm;
