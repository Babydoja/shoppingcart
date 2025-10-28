import React from 'react'
import Sides from '../assets/Sides.png'

export default function Story() {
  return (
    <div className='flex justify-between py-10 items-center pl-[140px] my-5'>
        <div>
            <h1 className='text-5xl font-bold'>Our Story</h1>
            <p className='my-5'>Launced in 2015, Exclusive is South Asia’s premier online shopping
                <br /> makterplace with an active presense in Bangladesh. Supported 
                <br /> by wide range of tailored marketing, data and service solutions, <br />
                 Exclusive has 10,500 sallers and 300 brands and serves 3 <br />
                  millioons customers across the region. </p>
            <p>Exclusive has more than 1 Million products to offer, growing at a <br />
             very fast. Exclusive offers a diverse assotment in categories <br /> ranging  from consumer.</p>
        </div>
        <div>
            <img src={Sides} alt="" />
        </div>

    </div>
  )
}
