import type { FormData } from "./CheckoutPage";

const Step1Personal = ({ formData, setFormData }:{formData: FormData,setFormData: React.Dispatch<React.SetStateAction<FormData>>}) => {
  return (
    <div className="w-1/2 bg-white border border-gray-200 rounded-xl shadow-sm p-6">

      <h2 className="text-xl font-semibold mb-5">Personal Information</h2>

      <div className="space-y-4">

        <div>
          <label className="block text-sm text-gray-600 mb-1">Name</label>
          <input
            placeholder="Enter your name"
            value={formData.name}
            onChange={e =>
              setFormData({ ...formData, name: e.target.value })
            }
            className="w-full border border-gray-300 rounded-md px-3 py-2  "
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Email</label>
          <input
            placeholder="Enter email"
            value={formData.email}
            onChange={e =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full border border-gray-300 rounded-md px-3 py-2   "
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Mobile</label>
          <input
            placeholder="Enter mobile number"
            value={formData.mobile}
            onChange={e =>
              setFormData({ ...formData, mobile: e.target.value })
            }
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>

      </div>

      <div className="flex justify-end mt-6">
    
      </div>

    </div>
  );
};

export default Step1Personal;
