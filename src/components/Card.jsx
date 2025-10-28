

const Card = ({data}) => {
    const {download_url:url,author}=data;
    
    
  return (
   
     <div className='bg-white h-65 w-65 border-2 border-red-400 rounded-2xl object-contain object-center overflow-hidden active:scale-95 cursor-pointer
        hover:scale-90 hover:shadow-2xl hover:shadow-red-400 active:shadow-red-600 active:shadow-3xl active:border-red-600 active:border-4'>
      <img src={url} className='h-[85%] w-full'/>
      <h5 className='text-black text-center'>{author}</h5>
    </div>

   
  )
}

export default Card
