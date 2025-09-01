import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [inputName, setInputName] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedName(inputName.trim());
    setInputName('');
  };

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-blue-100">
      <h1 className="text-4xl font-bold mb-6 text-blue-800">📝 Name Form</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-80">
        <label htmlFor="name" className="block text-lg font-medium text-gray-700 mb-2">
          Enter your name:
        </label>
        <input
          id="name"
          type="text"
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          placeholder="Your name"
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 mb-4"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-dark py-2 px-4 rounded hover:bg-blue-700 transition duration-200"
        >
          Submit
        </button>
      </form>

      {submittedName && (
        <p className="mt-6 text-2xl text-blue-900 font-semibold">
          Hello, <span className="underline">{submittedName}</span>!
        </p>
      )}
    </div>
  );
}

export default App;