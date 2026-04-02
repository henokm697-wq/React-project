import React, { useState } from 'react'
import { useEffect } from 'react'

function Registration() {
  //using useEffect hooks
  useEffect(() => {
    document.title = "signup page";
  }, []);

  const [data, setformdata] = useState({
    name: "",
    email: "",
    mobile: "",
  });
  const [errors, setError] = useState({});
  //handle the form data
  function handleInput(e) {
    setformdata({
      ...data, [e.target.name]: e.target.value
    });
  }
  //validation function
  function validate() {
    let error = {};
    //validate nameField
    if (!data.name.trim()) {
      error.name = "Name is required";
    }
    //validate emailField
    if (!data.email) {
      error.email = "email is required";
    }
    // else if (!/\s+@\s+\.\s+/.test(data.email)) {
    //   error.email = "invalid email please tray again";
    // }
    //validate mobileField
    if (!data.mobile) {
      error.mobile = "mobile is required";
    }
    else if (!/^[0-9]{10}$/.test(data.mobile)) {
      error.mobile = "phone number must be 10 digits";
    }
    return error;
  }
  const click = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      alert("you are successfuly submit data");
      console.log(data);
      setformdata({
        name: "",
        email: "",
        mobile: "",
      });
      setError({});
    }
    else {
      setError(validationErrors);
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 ">
      <form onSubmit={click} className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg">
        <h2 className=" bg-blue-600 text-white text-2xl font-bold mb-4 text-center">Sign UP</h2>
        <label className="block text-gray-700 font-bold mb-1">Full name</label>
        <input type="text" name="name" value={data.name} onChange={handleInput}
          className="w-full p-2 mb-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder='Enter name' />
        <span style={{ color: "red" }}>{errors.name}</span>
        <label className="block text-gray-700 font-semibold mb-1">email</label>
        <input type="email" name="email" value={data.email} onChange={handleInput}
          className="w-full p-2 mb-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder='Enter Email' />
        <span style={{ color: "red" }}>{errors.email}</span>

        <label className="block text-gray-700 font-semibold mb-1">phone number</label>
        <input type="number" name='mobile' value={data.mobile} onChange={handleInput}
          className="w-full p-2 mb-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder='Enter mobile' />
        <span style={{ color: "red" }}>{errors.mobile}</span>

        <div className='flex justify-center'>
          <button className=" bg-blue-500 text-white px-6 py-2 rounded
         hover:bg-blue-600 transition">Register</button>
        </div>

      </form>
    </div>
  )
}

export default Registration
