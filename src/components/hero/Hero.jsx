import React from 'react'
import { FaCalendarAlt } from "react-icons/fa";
import { FaPlay } from "react-icons/fa";
import bg from "../../assets/bg.png"


const Hero = () => {
  return (
    <div className='pt-[231px] pb-[155px] px-[100px] hero' >
        <h5 className='text-[#B0DC00] mb-[5px] text-[26px]'>Filmagnet</h5>
        <h2 className='text-[63px] w-[600px] mb-[37px] text-[white]'>Unlimited <span className='text-[#CCFF00]'> Entertainment </span>, Movies, TVs shows, & More.</h2>


        <div className='flex items-center mb-[47px] gap-[20px]'>
            <button className='bg-[#FFFFFF] border border-[black] w-[48px] h-[22px] text-[15px]   '>MOVIE</button>
            <span className='border border-[white] text-[white] px-[5px] text-[13px]'>HD</span>
            <span className='text-[white] text-[18px]'>Action , Drama</span>
            <p className='flex items-center text-white tetx-[18px]'>2023 <FaCalendarAlt className='text-[#B0DC00]'/></p>
        </div>


        <button className='flex gap-[7px] text-[white] bg-[#242424] items-center py-[12px] px-[12px] rounded-[24px] border-[#B0DC00] border-[2px]'><FaPlay /> Play Now</button>
    </div>
  )
}

export default Hero