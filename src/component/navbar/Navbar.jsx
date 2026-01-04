
import { useEffect, useState } from "react"
import { Link, useLocation} from "react-router-dom"
import { FiAlignJustify } from "react-icons/fi";
import { IoClose } from "react-icons/io5";

const Navbar = () => {

  const [isOpen,setIsOpen]=useState(false);
  const[activeLink,setActiveLink]=useState("/");
  const location= useLocation();

  useEffect(()=>{
    setActiveLink(location.pathname)
  },[])
  



  const toggleOpen=()=>{
    setIsOpen(!isOpen);
  }

  const activeColor=(path)=>{
    setActiveLink(path)
  }
    


  return (
    <>
        <nav className="bg-black text-white py-4 relative">
            <div className="container mx-auto flex justify-between items-center ">
                <h1 className="font-bold hover:text-amber-600 text-2xl">Logo</h1>
                {/* Md & Big responsive */}
                <button onClick={toggleOpen} className="block md:hidden">
                  {isOpen? <IoClose />: <FiAlignJustify />}  
                </button>
                <ul className="hidden md:flex space-x-6">
                    <li>
                      <Link 
                        to={"/"} 
                        onClick={()=>activeColor('/')} 
                        className={`${activeLink==='/'? 'text-red-600': 'hover:text-gray-400'}`}
                      >
                        Home
                      </Link>
                   </li>
                    <li><Link to={"/product"}onClick={()=>activeColor('/product')} className={`${activeLink==='/product'? 'text-red-600': 'hover:text-gray-400'}`} >Product</Link></li>
                    <li><Link to={"/contact"}onClick={()=>activeColor('/contact')} className={`${activeLink==='/contact'? 'text-red-600': 'hover:text-gray-400'}`}>Contact</Link></li>
                    <li><Link to={'/about'}onClick={()=>activeColor('/about')} className={`${activeLink==='/about'? 'text-red-600': 'hover:text-gray-400'}`}>About us</Link></li>
                </ul>
                <button className="bg-white text-black hidden md:block hover:bg-gray-300 py-2 px-4 rounded font-bold">Login</button>

                {/* Mobile responsive */}
                <div className= {`bg-green-500 text-white absolute top-full left-0 w-full z-50 ${isOpen? "block":"hidden"}`}>
                  <ul className="flex flex-col items-center  md:hidden">
                    <li><Link to={"/"} onClick={toggleOpen} >Home</Link></li>
                    <li><Link to={"/product"} onClick={toggleOpen}>Product</Link></li>
                    <li><Link to={"/contact"} onClick={toggleOpen}>Contact</Link></li>
                    <li><Link to={'/about'} onClick={toggleOpen}>About us</Link></li>
                    <li>
                      <button className="block md:hidden bg-white text-black font-bold py-1.5 px-6 my-2 rounded hover:bg-gray-300">Login</button>
                    </li>
                  </ul>
                </div>
            </div>
        </nav>
    </>
  )
}

export default Navbar