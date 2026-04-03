import React from 'react'
import Bannerimg from '../../assets/books.jpg'
export default function Banner() {
  return (
    <div className='flex justify-around p-16'>
        <div>
            <h1>Welcome to Bookverse</h1>
            <button className='btn btn-active'>Explore Books</button>
        </div>
        <div>
            <img className='w-2/3' src={Bannerimg} alt="" />
        </div>
    </div>
    )
}