import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';
import Swal from "sweetalert2";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Manger = () => {
  const ref = useRef()
  const passwordRef = useRef()
  const [form, setform] = useState({ site: "", username: "", password: "" })
  // const [passwordArray, setpasswordArray] = useState([])

  useEffect(() => {
    let passwords = localStorage.getItem("passwords")
    if (passwords) {
      setPasswordArray(JSON.parse(passwords))
    }
    else {

    }
  }, [])

  const showpassword = () => {
    passwordRef.current.type = "text"
    if (ref.current.src.includes("src/assets/hide.png")) {
      ref.current.src = "src/assets/view.png"
      passwordRef.current.type = "text"
    }
    else {
      passwordRef.current.type = "password"
      ref.current.src = "src/assets/hide.png"
    }
  }

  const [passwordArray, setPasswordArray] = useState([]);
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("passwords"));
    if (saved) {
      setPasswordArray(saved);
    }
  }, []);

  const savepassword = () => {
    if (form.site.length>3 && form.username.length>3 && form.password.length>3) {
      const updatedArray = [...passwordArray, { ...form, id: uuidv4() }];
      setPasswordArray(updatedArray);
      localStorage.setItem("passwords", JSON.stringify(updatedArray));
      setform({ site: "", username: "", password: "" })
      toast.success('password saved successfully', {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
    else {
      toast(' Error:password not saved ');
    };
  }

  const deletepassword = (id) => {
    console.log("Deleted", id)
    let c = confirm('are sure you want delete it')
    if (c) {
      const updatedArray = passwordArray.filter(item => item.id !== id);
      setPasswordArray(updatedArray);
      localStorage.setItem("passwords", JSON.stringify(updatedArray));
    }
    toast.success('password deleted ', {
      position: "bottom-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  }

  const editpassword = (id) => {
    console.log("Edited The Info", id)
    setform(passwordArray.filter(i => i.id === id)[0])
    const updatedArray = passwordArray.filter(item => item.id !== id);
    setPasswordArray(updatedArray);
  }

  const handlechange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }

  return (
<>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition="bounce"
      />

      
      <div>
        <div className=" absolute min-h-screen  w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]">
          <div className=" p-2 md:px-0 md:container md:mx-auto  md:w-full ">
            <div className=" text-center font-bold text-4xl my-4"> <span className='bg-clip-text text-transparent bg-linear-to-r from-purple-500 to-blue-500 inline-block]'>Pass</span><span className='text-green-600'>&lt;Saver/&gt;</span></div>
            <p className='font-bold text-2xl  text-center bg-clip-text text-transparent bg-linear-to-r from-[#2516c7] to-[#71b1a2] inline-block]'>Manage Your Password Of Every Sites</p>
            <div className="flex text-black flex-col p-4 gap-3 items-center">
              <input value={form.site} onChange={handlechange} placeholder='Enter Website URL' className='  border-2 rounded-xl my-2 border-viloet-300 text-black  w-1/2 px-2 py-1' type="text" name="site" id="site" />
              <div className="flex flex-col md:flex-row w-1/2 justify-between gap-8">
                <input value={form.username} onChange={handlechange} placeholder='Enter Username' className='border-2 rounded-full w-full border-violet-300 text-black  py-1 px-2 ' type="text" name="username" id="username" />
                <div className="relative">
                  <input ref={passwordRef} value={form.password} onChange={handlechange} placeholder='Enter Password' className='border-2   rounded-full w-full border-violet-300 text-black py-1 px-2' type="password" name="password" id="password" />
                  <span className=' hover:cursor-pointer absolute right-3 px top-2.5 ' onClick={showpassword} > <img ref={ref} className='w-4 p1' src="src/assets/hide.png" alt="" /></span>
                </div>
              </div>

              <button onClick={savepassword} className='flex justify-center items-center  hover:bg-violet-00 bg-violet-300 font-bold rounded-full px-7 border py-3 w-fit'> <lord-icon
                src="https://cdn.lordicon.com/efxgwrkc.json"
                trigger="hover">
              </lord-icon> Save Password</button>

            </div>
          </div>
          <div className="passwords w-1/2 mx-auto ">
            <h1 className='font-bold text-2xl text-center py-2' >Your Paswords</h1>
            {passwordArray.length === 0 && <div className='font-bold text-2xl'>No Info Saved Yet!</div>}
            {passwordArray.length != 0 && <table className="table-auto mb-10 w-full ring-2 ring-violet-300 rounded-md overflow-hidden">
              <thead className=' bg-violet-500 text-white  '>
                <tr>
                  <th className='py-2' >Site</th>
                  <th className='py-2' >Username</th>
                  <th className='py-2' >Passwords</th>
                  <th className='py-2' >Actions</th>
                </tr>
              </thead>
              <tbody className='bg-violet-200 ' >
                {passwordArray.map((item, index) => {
                  return <tr key={index}>
                    <td className=' py-2 text-center w-32 ' > <a href={item.site} target='blank'>{item.site}</a></td>
                    <td className=' py-2 text-center w-32 ' >{item.username}</td>
                    <td className=' py-2 text-center w-32 ' >{item.password}</td>
                    <td className=' py-2 text-center w-32 ' >
                      <span className=' Edit cursor-pointer mx-2' onClick={() => { editpassword(item.id) }}>
                        <lord-icon
                          src="https://cdn.lordicon.com/iubtdgvu.json"
                          trigger="hover"
                          stroke="bold"
                          colors="primary:#4f1091,secondary:#cb5eee"
                          style={{ "width": "30px", "height": "30px" }}>
                        </lord-icon>
                      </span>
                      <span className=' Delete cursor-pointer' onClick={() => { deletepassword(item.id) }}>
                        <lord-icon
                          src="https://cdn.lordicon.com/tftntjtg.json"
                          trigger="morph"
                          stroke="bold"
                          state="morph-trash-in"
                          colors="primary:#8930e8,secondary:#cb5eee"
                          style={{ "width": "30px", "height": "30px" }}>
                        </lord-icon>
                      </span>
                    </td>
                  </tr>
                })}
              </tbody>
            </table>}
          </div>
        </div>
        </div>
      </>
      )
}
      export default Manger
