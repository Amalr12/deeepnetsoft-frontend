import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer';
import { PiPhoneDisconnectFill } from 'react-icons/pi';
import { MdEmail } from 'react-icons/md';
import { FaFacebook, FaInstagram, FaLocationDot, FaTwitter } from 'react-icons/fa6';
import { ImCross } from 'react-icons/im';
import { addMenuApi, getMenuApi } from '../services/allApi';

function Menu() {
 const [menu,setMenu]=useState({
    name:"",desc:"",image:"",price:""
 })
 console.log(menu);
 
 const [modal,setModal]=useState(false)
 const [preview,setPreview]=useState("")
 const [allMenu,setAllMenu]=useState([])
 
  const [activeTab, setActiveTab] = useState(0);

 const handleAdd=async()=>{
    const {name,desc,image,price}=menu
    if(!name || !desc || !image || !price){
        alert("Please fill the form")
    }else{
        const reqBody= new FormData()
         for (let key in menu) {
        reqBody.append(key, menu[key])
      }

      const result =await addMenuApi(reqBody)
      console.log(result);
      
      
    }
 }

 const getAllMenu=async()=>{
    try {
        const result=await getMenuApi()
        console.log(result);
        setAllMenu(result.data)

        
    } catch (error) {
        console.log(error);
        
    }
 }
 console.log(allMenu);
 
 const handleUpload=(e)=>{
     setMenu({ ...menu, image: e.target.files[0] })
    const url = URL.createObjectURL(e.target.files[0])
    setPreview(url)
 }
  console.log(preview);

  useEffect(()=>{
    getAllMenu()
  },[allMenu])
 

    return (
        <>
            <Header />
            <div className=' bg-black h-screen flex flex-col  menu-hero p-10' >
                <h1 className='text-6xl text-center text-white mt-10'>Menu</h1>
                <p className='text-xl text-center text-white p-10'>Please take a look at our menu featuring food, drinks, and brunch. If you'd like to <br /> place an order, use the "Order Online" button located below the menu.</p>
            </div>
            <div className="bg-[url('/blackbg.jpg')] bg-cover bg-center  py-6 grid md:grid-cols-4 justify-around  p-30 gap-10">
           {
           allMenu?.length>0?
           allMenu.map((item,index)=>(
 <div>
               
                <button key={index} onClick={() => setActiveTab(index)} className={` px-6 py-3 border bg-black border-yellow-500 text-white hover:bg-orange-400 hover:text-black transition  ${activeTab === index ? "border-b-2 border-black text-red-600 bg-orange-400" : "text-gray-600  "}`}>
                    {item?.name}
                </button>
            </div>
           )):
           <h1>No Foods Added</h1>
           }

                
              <button onClick={()=>setModal(!modal)} className=" px-4 py-3 border bg-blue-600  text-white  hover:text-black transition">
                    ADD MENU <span className='text-2xl' >+</span>
                </button>

                {
                    modal&&
                    <div id="dialog" aria-labelledby="dialog-title" className="z-10 fixed inset-0 max-h-none overflow-y-auto bg-transparent backdrop:bg-transparent">
          <div className="fixed inset-0 bg-gray-900/50 transition-opacity "></div>
          <div className="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
            <div className="relative transform overflow-hidden rounded-lg bg-gray-800 text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all sm:w-full sm:max-w-lg">
              <div className="bg-gray-800 p-4 flex justify-between text-white">
                <h1 className='text-2xl'>Add MENU</h1>
                <h1 onClick={() => setModal(false)} className='text-4xl'><ImCross /></h1>

              </div>
              <div className='bg-white px-4 pt-3 pb-4 sm:p-6 sm-pb-4'>
                <div className='mb-3'>
                  <input onChange={(e) => setMenu({ ...menu, name: e.target.value })} type="text " placeholder='name' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>


                <div className='mb-3'>
                  <input onChange={(e) => setMenu({ ...menu, price: e.target.value })} type="text " placeholder='price' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
                 <div className='mb-3'>
                  <input onChange={(e) => setMenu({ ...menu, desc: e.target.value })} type="text " placeholder='description' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
                {!preview ? <label htmlFor="uploadBookImg">
                  <input onChange={(e)=>handleUpload(e)} id='uploadBookImg' type="file" style={{ display: "none" }} alt='no image' />
                  <img src="https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118929_1280.png" alt="" style={{ width: "200px", height: "200px" }} />
                </label> :
                  <img src={preview} alt="" style={{ width: "200px", height: "200px" }} />
                }
              </div>
              <div className=' px-4 py-3 flex flex-cols gap-2 justify-end'>
                <button type='button' className='w-1/4 inline-flex justify-center rounded-md bg-orange-400 px-2 py-2 text-sm font-semibold shadow-xs '>Reset</button>
                <button onClick={handleAdd} type='button' className='w-1/4 inline-flex justify-center rounded-md bg-green-600 px-2 py-2 text-sm font-semibold shadow-xs '>Add</button>
              </div>

            </div>
          </div>
        </div>
                }

            </div>
            <div className="menu-item-list ">


                <div className='items grid md:grid-cols-4 gap-10 items-start p-10 m-50 '>
                   {

                    <div className=" ">
                        <img src="/appitizer 1.png" className="w-50 mb-4" />

                        <h2 className="text-4xl font-bold text-white ms-30 ">
                            APPETIZERS
                        </h2>
                    </div>}



                    {/* CENTER LINE */}
                    <div className="hidden md:flex justify-center">
                        <div className="w-0.5 h-60 bg-gray-300"></div>
                    </div>

                    {/* RIGHT */}
                    <div className="space-y-8  ">
                        <MenuItem
                            name="FIRE CRACKER SALMON"
                            price="$16"
                            desc="Broiled Cajun salmon bites topped with sauce"
                        />
                        <MenuItem
                            name="LAMB CHOPS"
                            price="$26"
                            desc="Garlic and rosemary marinated lamb chops"
                        />
                        <MenuItem
                            name="FRIED RED SNAPPER BITES"
                            price="$18"
                            desc="Deep fried snapper served with remoulade"
                        />
                    </div>
                    <div className="hidden md:flex justify-center">
                        <img src="/1 41.png" className="w-60" />


                    </div>

                </div>


            </div>
            <div className='menu-item-list'>
                <div className=" gap-4 grid md:grid-cols-4  justify-center items-center p-2 md:m-40  outline-dotted outline-gray-300 outline-1">

                    <div className='bg-red-400 text-white  px-3 py-2'>
                        <h1 className='text-4xl font-bold shadow-2xl'>SALADS</h1>
                        <p>Options to Add Protein</p>
                    </div>
                    <div className='bg-gray-300 w-0.5 h-20 ms-5'></div>
                    <div className='text-white w-full'>
                        <h1 className='text-xl'>house salad with beans.................$06
                        </h1>
                        <p className='text-xl'>CAESAR salad.............................$08
                        </p>
                    </div>
                    <div>
                        <div className=" md:flex justify-center">
                            <img src="/dish.png" className="w-60" />


                        </div>
                    </div>

                </div>

            </div>
            <div className='menu-item-list'>
                <div className=" justify-center bg-black m-30 p-10 outline-1 outline-gray-300 rounded grid grid-cols-7 gap-6 pe-3 text-white">
                    <div className=''>
                        <h1 className='dancing-script-ontime text-orange-400'>Be there on time</h1>
                        <h1 className='text-3xl item-start'>OPENING HOURS</h1>
                    </div>
                    <div className='bg-gray-300 w-0.5 h-20 ms-7'></div>
                    <div>
                        <h1> MONDAY-THURSDAY</h1>
                        <h2 className='text-blue-800'>12:00 PM - 10:00 aM</h2>
                    </div>
                    <div className='bg-gray-300 w-0.5 h-20 ms-5'></div>
                    <div>
                        <h1> MONDAY-THURSDAY</h1>
                        <h2 className='text-blue-800'>12:00 PM - 10:00 aM</h2>
                    </div>
                    <div className='bg-gray-300 w-0.5 h-20 ms-5'></div>
                    <div>
                        <h1> MONDAY-THURSDAY</h1>
                        <h2 className='text-blue-800'>12:00 PM - 10:00 aM</h2>
                    </div>
                </div>
            </div>
            <div className=''>
                <div className=' bg-black p-5   text-center grid md:grid-cols-3 gap-10'>
               
                   <div className='border border-amber-600 rounded h-30 p-6 py-3'>
                         <h1 className='text-orange-400'>Connect with Us</h1>
                        <div className='flex justify-between text-white mt-3'>
                            <PiPhoneDisconnectFill className='text-orange-40'/>
                            <h1 className='text-white'>9876543210</h1>
                        </div>
                        <div className='flex justify-between text-white'>
                            <MdEmail className='text-orange-40'/>
                            <h1 className='text-white'>info@deepnetsoft.com</h1>
                        </div>
                   </div>
                     <div className= 'text-center border border-amber-600 rounded h-30 p-6 py-3'>
                     
                        <div className='text-center ps-40 '>
                          <img className='w-10' src="/Frame 532.png" alt="" />
                        </div>
                      
                           <h1 className='text-white mt-2'><span className='text-orange-400'>DEEP</span> NET <span className='text-gray-300' >SOFT</span  ></h1>
                           <div className='flex justify-around text-white'>
                            <FaInstagram />
                            <FaTwitter />
                            <FaFacebook />
                           </div>
                     
                   </div>
                  <div className='border border-amber-600 rounded h-30 p-6 py-3'>
                         <h1 className='text-orange-400'>Find Us</h1>
                        <div className='flex justify-between text-white mt-3'>
                            <FaLocationDot  className='text-orange-400'/>
                            <h1 className='text-white flex text-justify'>First floor, Geo infopark, Infopark EXPY, Kakkanad</h1>
                        </div>
                       
                   </div>
                </div>
            </div>
            <Footer />


        </>
    )
}

export default Menu
function MenuItem({ name, price, desc }) {
    return (
        <div>
            {/* Title + Dotted Line + Price */}
            <div className="flex items-center text-cente mt-10">
                <h3 className="whitespace-nowrap text-white text-3xl">{name}</h3>

                {/* Dotted line */}
                <div className="flex-1 border-b border-dotted border-gray-400 mx-2"></div>

                <span className="text-white">${price}</span>
            </div>

            {/* Description */}
            <p className="text-white  mt-1">
                {desc}
            </p>
        </div>
    );
}