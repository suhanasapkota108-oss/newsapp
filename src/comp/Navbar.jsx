import React, { useContext, useState } from 'react'
import { FaMoon, FaSearch, FaSun } from "react-icons/fa";
import { IoMenu } from "react-icons/io5";
import { ThemeContext } from '../context/Themecontext';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { IoClose } from "react-icons/io5"; // for close icon
import Img from "../assets/img1.png"


let links = ["Business", "Entertainment", "General", "Health", "Science", "Sports", "Technology"]

function Navbar({setArticles}) {
  let { theme, setTheme } = useContext(ThemeContext)
let [open, setOpen]= useState(false)
  const handleSearch =async(e)=> {
    const search = e.target.value
    try {
      const res= await axios.get(`https://newsapi.org/v2/top-headlines?everything?q==${search}&apiKey=${import.meta.env.VITE_API_KEY}`)
     
      setArticles(res.data.articles)
    } catch (error) {
      console.log(error);
    }
    console.log(search);

  }

  let toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      setTheme('light')
      localStorage.setItem('theme', 'light')   // ✅ fixed here
    }
  }

  return (
    <div className='fixed w-full bg-white dark:bg-blue-900 dark:text-white z-10 shadow-md'>
      <div className='max-w-7xl mx-auto px-4 py-3 flex items-center justify-between'>
        {/* Logo */}
        <Link to={`/general`}>
        <div className='md:text-2xl text-lg font-bold text-blue-600 dark:text-white cursor-pointer'>
<img src={Img}  className="h-9 w-auto md:h-14" alt="" />     
   </div></Link>

        {/* Desktop Links */}
        <div className='hidden md:flex space-x-6'>
          {links.map((link) => (
            <Link to={`/${link.toLocaleLowerCase()}`} key={link} className='text-gray-700 font-serif  dark:text-white dark:hover:text-white
            hover:text-blue-900
              transition'>
              {link}
            </Link>
          ))}
        </div>

        <div className='flex items-center justify-center gap-4'>
          {/* Search */}
          <div className='relative bg-gray-200 hover:text-blue-600 p-2 rounded-lg'>
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <input onChange={handleSearch}
              type="text"
              placeholder='Search news....'
              className='md:pl-10 pl-7 w-30 md:w-64 outline-none focus:outline-none text-blue-900'
            />
          </div>

          {/* Dark mode */}
          <button onClick={toggleTheme} className='bg-gray-200 dark:bg-blue-500 dark:text-gray-300 px-3 py-2 rounded-lg cursor-pointer'>
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </button>

          {/* Mobile menu */}
          <button onClick={()=>setOpen(!open)} className='md:hidden dark:text-gray-200'>
            {
              open ? <IoClose size={25}/> :  <IoMenu size={25} />
            }
           
          </button>
        </div>
      </div>
                {/* Mobile menu */}
{
  open && (
    <div className='md:hidden px-4 pb-4 bg-white dark:bg-gray-900 shadow-md rounded-lg'>
      {
        links.map((link)=>{
          return (
          <Link 
          key={link}
          to={`/${link.toLowerCase()}`}
          onClick={()=>setOpen(false)}
          className='block py-2 text-gray-700 dark:text-gray-200 dark:hover:text-white hover:text-blue-600 transition'>
            {link}
          </Link>
          );
        }) }
      </div>
  )
}
    </div>
    
  )
}

export default Navbar
