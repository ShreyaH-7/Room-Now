import {Link} from "react-router-dom";
export default function Navbar(){
    return(
    <div className="flex justify-between items-center px-10 py-10 text-white w-full">
        <Link to='/' className="text-xl font-semibold">
          BookNow
        </Link>
        <Link to='/login' className='hover:text-gray-300'>
          Login
        </Link>
    </div>
    );
}