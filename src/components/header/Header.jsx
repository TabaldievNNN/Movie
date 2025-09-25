import React from 'react'
import logo from "../../assets/logo.svg"
import { FaSearch } from "react-icons/fa";
import { BiWorld } from "react-icons/bi";
import { useNavigate } from 'react-router-dom';




const menu = ["HOME", "MOVIE", "TV SHOW", "WEB SERVICE", "PREMIUM"]
const Header = () => {
    const navigate = useNavigate();

    const goToSignIn = () => {
        navigate("/signin");
        console.log("Button clicked");
        
    }

  return (
    <div className='header flex justify-between items-center pt-[30px]'>
        <div className="logo flex items-center px-[36px] ">
            <img src={logo} alt="" />
            <p className='text-[white] text-[30px]'>Filmagnet</p>
        </div>


        <div className="menu text-[white] pt-[30px]">
            {menu.map( (m, i)  => {
                return  <a href="" key={m} className={`px-[40px] border-solid ${(i + 1) !== menu.length ? "border-r " : ""}`}>{m}</a>
            })}
        </div>


        <div className="btns flex items-center pr-[55px] pt-[21px] ">
            <button className='text-[white] pr-[30px]'>
            <FaSearch   />
            </button>
            <div className='flex items-center pr-[20px] gap-[20px]'>
                <BiWorld className='text-[#CCFF00] '/>
                <select className='text-[white] text-[18px] '>
                    <option>EN</option>
                    <option>RU</option>
                </select>
            </div>
            
            <button onClick={goToSignIn} className='text-white w-[105px] h-[39px] rounded-[20px] border-[#B0DC00] border-[2px]
            text-[18px]'>SIGN IN</button>
            
        </div>
    </div>
  )
}

export default Header