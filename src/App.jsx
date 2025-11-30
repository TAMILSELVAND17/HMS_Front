// import axios from 'axios'
// import React, { useEffect, useState } from 'react'

// const App = () => {
//   const[products,setProduct]=useState([])
//   const fetchProducts = async()=>{
//     try {
//       const res = await axios.get('https://fakestoreapi.com/products')
//       setProduct(res.data);
      
//     } catch (error) {
//       console.error('Error fetching products:', error);
      
//     }
//   };

//   useEffect(()=>{
//     fetchProducts();
//   },[])


//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`https://fakestoreapi.com/products/${id}`);
//       setProduct((prev) => prev.filter((product) => product.id !== id));
    
//     } catch (error) {
//       console.error("Error deleting product:", error);
//       alert("Failed to delete product. Please try again.");
//     }
//   };

//   return (
//     <div>
//       {
//         products.map((product)=>(
//           <div key={product.id}>
//             <h2>{product.title}</h2>
//                <button onClick={()=>handleDelete(product.id)} className='bg-amber-500 rounded-xl border-2 cursor-pointer'>delete</button>

//           </div>
//         ))
//       }

//     </div>
//   )
// }

// export default App



// import React, { useState } from 'react'



// const App = () => {
//   const [amount,setAmount] = useState("")
// console.log(amount);
// const handlsubmit = (e)=>{
//   e.preventDefault();
//  if (amount === "") {
//   alert("please enter the amount")
  
//  } else {
//   var option ={
//     key:import.meta.env.VITE_KEY,
//     key_secret:import.meta.env.VITE_KEY_SECRET,
//     amount:amount*100,
//     currency:"INR",
//     name:"MD civil",
//     description:"for testing purpose",
//     handle:function(response) {
//       alert(response.razotpay_payment_id);
//     },
//     prefill:{
//       name:"vickram",
//       email:"vickramsingle@gmail.com",
//       contact:"234567890",
//     },
//     notes:{
//       address:"Razorpay Corporate office",
//     },
//     theme:{
//       color:"#3399cc"
//     },

//   }
//   var pay = new window.Razorpay(option);
//   pay.open();
  
//  }
// }
//   return (
//       <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
//       <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md text-center">

//         <h2 className="text-2xl font-bold text-amber-600 mb-6">
//           Razor Payment Method
//         </h2>

//         <input
//           type="number"
//           placeholder="Enter the amount"
//           className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none bg-gray-100"
//           value={amount}
//           onChange={(e) => setAmount(e.target.value)}
//         />

//         <button
//           onClick={handlsubmit}
//           className="mt-6 w-full bg-amber-600 text-white py-3 rounded-xl font-semibold text-lg hover:bg-amber-700 transition-all shadow-md"
//         >
//           Submit
//         </button>

//       </div>
//     </div>
//   )
// }

// export default App







import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import RoomManagement from './pages/room/RoomManagement';
import Attendance from './pages/Attendance';
import StudentManagement from './pages/StudentManagement';
import AdminManagement from './pages/AdminManagement';
import Feedback from './pages/Feedback';
import BlockSelection from './pages/room/BlockSelection';
import RoomSelection from './pages/room/RoomSelection';
import CreateBlockModal from './pages/room/CreateBlockModal';
import AddRoomModal from './pages/room/AddRoomModal';

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/room-management" element={<RoomManagement />} />
          
          {/* Room Management Additional Routes */}
          <Route path="/blocks" element={<BlockSelection />} />
          <Route path="/blocks/:blockId/rooms" element={<RoomSelection />} />
          <Route path="/create-block" element={<CreateBlockModal />} />
          <Route path="/blocks/:blockId/add-room" element={<AddRoomModal />} />
          
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/student-management" element={<StudentManagement />} />
          <Route path="/admin-management" element={<AdminManagement />} />
          <Route path="/feedback" element={<Feedback />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;