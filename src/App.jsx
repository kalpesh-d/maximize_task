import { useState } from "react"
import FormComponent from "./components/FormComponent"

const lists = ["Homepage", "About", "testimonial"]

const pageFields = {
  Homepage: ["firstName", "lastName"],
  About: ["feedback", "contact"],
  testimonial: ["review", "review2"]
}

function App() {
  const [page, setPage] = useState(lists[0]);

  const handleForm = (data) => console.log("Form submitted:", data);

  return (
    <section className="container mx-auto flex flex-col md:flex-row gap-8 mt-10 p-6">
      <ul className="flex flex-col w-full md:w-1/4 gap-2">
        {lists.map((list) => (
          <button
            key={list}
            onClick={() => setPage(list)}
            className={`px-4 py-2 rounded-lg font-medium border transition 
              ${page === list
                ? "bg-sky-500 text-white border-sky-500"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-300"
              }`}
          >
            {list}
          </button>
        ))}
      </ul>

      <div className="w-full md:w-3/4">
        <h3 className="mb-6 capitalize font-bold text-2xl tracking-wide text-gray-800">{page}</h3>
        <FormComponent pageField={pageFields[page]} onSubmit={handleForm} />
      </div>
    </section>
  )
}

export default App
