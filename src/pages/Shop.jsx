import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Filter, ShoppingCart } from 'lucide-react'


export default function Shop() {
    const [product, setproduct] = useState([])
    const [filterproduct, setfilterproduct] = useState('All')
   
 
     useEffect(() => {
        fetch('https://fakestoreapi.com/products')
         .then((res)=>(res.json()))
         .then((data)=>{
             setproduct(data)
             console.log(data);
         }).catch((error)=>{
             console.log('Error Feching data' , error);
         })
     }, [])

     let Filtered = [...product]

     if (filterproduct != 'All') {
        return Filtered = Filtered.filter((filterc)=>{
        filterc.category.toLowerCase() == filterproduct.toLowerCase()
     })
     }
 

    
   return (
     <div>
         <div className='flex justify-between px-[140px] py-[50px] items-center'>
             <h1 className='font-bold md:text-4xl text-2xl'>Explore Our <span className='text-[#DB4444]'>Products</span></h1>
             <div className='flex gap-[10px]'>
             </div>
         </div>

         <div className='mx-[140px] px-[10px] flex justify-between shadow bg-white rounded-md h-[10vh] items-center'>
            <div className='flex gap-5 items-center'>
                <Filter className='text-[#DB4444]'/>
                <button onClick={()=>setfilterproduct('All')}>All</button>
                <button onClick={()=>setfilterproduct("men's clothing")}>men's collection</button>
                <button onClick={()=>setfilterproduct('jewelry')}>Jewelry</button>
                <button onClick={()=>setfilterproduct('electronics')}>electronics</button>
                <button onClick={()=>setfilterproduct("women's collection")}>Women's collection</button>
            </div>
            <div>
                <input type="text" placeholder='search product here' className='border-[0.2px] border-[#DB4444] py-2 rounded-sm px-9' />
            </div>
            <div>
                <select name="" id="" className='border-[0.2px] border-[#DB4444] py-2 rounded-sm px-9'>
                    <option value="default">Sort by default</option>
                    <option value="low">Low to high</option>
                    <option value="high">High to low</option>
                    <option value="range">RANGE</option>
                </select>
            </div>
         </div>
 
         <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-8'>
             {
                 Filtered.map((eachproduct , index)=>(
                     <Link 
                         to={`/single/${eachproduct.id}`} 
                         key={index} 
                         className=' rounded-2xl transition flex flex-col hover:shadow-lg hover:scale-105 duration-200'
                     >
                     <div className='relative'>
                             <div className='bg-gray-300 w-full'>
                                 <img src={eachproduct.image} alt={eachproduct.title} className=' w-40 h-40 object-contain mx-auto' />
                             </div>
                             <p className="text-white absolute top-2 left-2 bg-[#DB4444] rounded-full text-xs px-2 py-1">{eachproduct.category}</p>
                     </div>
                     <div className="mt-4 flex flex-col flex-grow p-4">
                         <h2 className="font-semibold text-black text-lg truncate">{eachproduct.title}</h2>
                         <p className="text-gray-600 text-sm mt-2 line-clamp-3">{eachproduct.description}</p>
                         <div className="flex justify-between items-center my-3">
                             <div>
                                 <span className="text-2xl font-bold text-[#DB4444]">
                                     ${eachproduct.price}
                                 </span>
                             </div>
                             <button  className="bg-[#DB4444] hover:bg-[#db4444de] text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors duration-200 transform hover:scale-105">
                                 <ShoppingCart className="w-4 h-4" />
                                 Add to Cart
                             </button>
                         </div>
                     </div>
           
                 {/* </div> */}
                 </Link>
                 ))
             }
 
         </div>
 
         <div className='flex justify-center items-center'>
             <button className='bg-[#DB4444] text-white py-2 px-10 rounded-sm '>View All Products</button>
         </div>
     </div>
   )
}
