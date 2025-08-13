import { useState } from "react"

const FormComponent = ({ pageField, onSubmit }) => {
  const [formData, setFormData] = useState({})

  const handleChange = (field, value) => setFormData((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form className="flex flex-col gap-4 bg-white p-6 rounded-xl shadow-lg border border-gray-200" onSubmit={handleSubmit}>
      {pageField.map((field) => (
        <div key={field} className="flex flex-col">
          <label htmlFor={field} className="text-sm font-medium text-gray-700 mb-1 capitalize">{field}</label>
          <input type="text" id={field} className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition w-full"
            value={formData[field] || ""} onChange={(e) => handleChange(field, e.target.value)}
          />
        </div>
      ))}
      <button type="submit" className="mt-2 px-4 py-2 bg-sky-500 rounded-lg text-white font-medium hover:bg-sky-600 active:bg-sky-700 transition">Submit</button>
    </form>
  )
}

export default FormComponent
