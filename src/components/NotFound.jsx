import { Link } from "react-router-dom"

const NotFound = () => {
  return (
   <div className="h-[80%] w-full overflow-auto flex flex-col justify-center items-center bg-black text-red-500 font-bold text-4xl  transition-all duration-500">
  
  <h2 className="text-5xl mb-4 drop-shadow-[0_0_10px_#ff0000] animate-pulse">
    404! Page Not Found
  </h2>
  
  <p className="text-lg text-gray-400 mb-8 italic">
    Looks like you’ve wandered off the map...
  </p>
  
  <Link 
    to="/" 
    className="border-2 border-red-500 text-red-400 px-6 py-2 rounded-2xl transition-all duration-300 hover:scale-105 hover:text-white hover:shadow-[0_0_20px_#ff0000]"
  >
    Back Home
  </Link>
</div>
  )
}

export default NotFound
