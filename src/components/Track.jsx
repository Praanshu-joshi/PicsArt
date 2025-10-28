import { useNavigate } from "react-router-dom"

const Track = () => {
    const navigate=useNavigate()
    const bck=()=>{
        navigate(-1);
    }
    const fwd=()=>{
        navigate(1)
    }
  return (
    <div className="bg-black  h-[5%] w-full font-bold text-white flex gap-4 items-center text-2xl p-4">
      <button className='bg-red-400 w-30 h-7 text-xl font-medium rounded-2xl active:scale-95' onClick={bck}>Back</button>
      <button className='bg-red-400 w-30 h-7 text-xl font-medium rounded-2xl active:scale-95' onClick={fwd}>Fwd</button>
     
    </div>
  )
}

export default Track
