'use client';
import React, { useState } from 'react';


const App = () => {
 
  const [showForm, setShowForm] = useState(false);

  
  const [companyName, setCompanyName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [state, setState] = useState('');


  const handleCreateClick = () => {
    setShowForm(true);
  };

 
  const handleCloseClick = () => {
    setShowForm(false);
    setCompanyName('');
    setPhoneNumber('');
    setState('');
  };


  const handleSubmit = (e) => {
    e.preventDefault(); 

    console.log('Form Submitted:');
    console.log('Company Name:', companyName);
    console.log('Phone Number:', phoneNumber);
    console.log('State:', state);

   
    handleCloseClick();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      {/* Create Button */}
      {!showForm && (
        <button
          onClick={handleCreateClick}
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition duration-300 ease-in-out"
        >
          Create New Entry
        </button>
      )}

      
      {showForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md transform transition-all duration-300 ease-in-out scale-100 opacity-100">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Company Information</h2>
            <form onSubmit={handleSubmit}>
             
              <div className="mb-5">
                <label htmlFor="companyName" className="block text-gray-700 text-sm font-medium mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  id="companyName"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                  placeholder="Enter company name"
                  required
                />
              </div>

              
              <div className="mb-5">
                <label htmlFor="phoneNumber" className="block text-gray-700 text-sm font-medium mb-2">
                  Phone Number
                </label>
                <input
                  type="tel" 
                  id="phoneNumber"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                  placeholder="e.g., 123-456-7890"
                  pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" 
                  required
                />
              </div>

              
              <div className="mb-6">
                <label htmlFor="state" className="block text-gray-700 text-sm font-medium mb-2">
                  State
                </label>
                <input
                  type="text"
                  id="state"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                  placeholder="e.g., CA, NY"
                  maxLength="2" 
                  required
                />
              </div>

              
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={handleCloseClick}
                  className="px-6 py-3 bg-gray-300 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-75 transition duration-300 ease-in-out"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75 transition duration-300 ease-in-out"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;