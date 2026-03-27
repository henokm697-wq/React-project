import React,{useState} from 'react'
import{useEffect} from 'react'

function Registration() {
  useEffect(()=>{
          document.title="signup page";
      },[]);
    const[name,setName]=useState('');
    const[email,setEmail]=useState('');
    const[num,setNumber]=useState('');
    const[file,setFile]=useState('');
      const[subitedata,setSubmitedData]=useState(null);

    const click=(e)=>{
      e.preventDefault();
       setSubmitedData({name,email ,num,file})
       setName('');
       setEmail('');
       
    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 ">
      <form onSubmit={click} className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg">
        <h2 className=" bg-blue-600 text-white text-2xl font-bold mb-4 text-center">Sign UP</h2>
        <label className="block text-gray-700 font-bold mb-1">Full name</label>
        <input type="text"name="name" value={name} onChange={(e)=>setName(e.target.value)} 
        className="w-full p-2 mb-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder='Enter name'/>
        <label className="block text-gray-700 font-semibold mb-1">email</label>
        <input type="email"  name="email" value={email} onChange={(e)=>setEmail(e.target.value)}
        className="w-full p-2 mb-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder='Enter Password'/>
        <label className="block text-gray-700 font-semibold mb-1">phone number</label>
        <input type="number" value={num} onChange={(e)=>setNumber(e.target.value)}
        className="w-full p-2 mb-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder='Enter mobile'/>
        <label className="block text-gray-700 font-semibold mb-1">upload cv</label>

        <input type="file" value={file} onChange={(e)=>setFile(e.target.value)}
        className="w-full p-2 mb-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"/>
        <div className='flex justify-center'>
          <button className=" bg-blue-500 text-white px-6 py-2 rounded
         hover:bg-blue-600 transition">Register</button>
        </div>
        {subitedata &&(
          <div>
      <h2>your name is {subitedata.name}</h2>
      <h2>email:{ subitedata.email}</h2>
      <h2>mobile:{ subitedata.num}</h2>
      <h2>file:{ subitedata.file}</h2>

      </div>
      )}
      </form>
    </div>
  )
}

export default Registration
