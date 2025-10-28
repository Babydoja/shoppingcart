import React from 'react'
import herobg from '../assets/herobg.png'
import applelogo from '../assets/applelogo.png'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <div>
        <div className='bg-black text-white h-[50vh] md:w-[60%] p-10 w-full m-auto my-10 flex justify-between items-center rounded-[2px]'>
            <div>
                <div className='flex gap-[20px] items-center'>
                    <img src={applelogo} alt="" />
                    <p className='font-thin md:text-[20px] text-[10px]'>iPhone 14 Series</p> 
                </div>
                <div>
                    <h1 className='md:text-[50px] text-[20px] font-bold'>Up to 10% <br /> off Voucher</h1>
                    <div className='flex items-center gap-4'>
                        <p className=' underline font-thin'>Shop Now</p>
                        <ArrowRight/>
                    </div>
                </div>
            </div>
            <div className="">
                <img src={herobg} alt="" />
            </div>

        </div>
    </div>
  )
}
