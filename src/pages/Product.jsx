import {Link} from 'react-router-dom'
import { Outlet } from 'react-router-dom'
const Product = () => {
  return (
    <div className="h-[80%] w-full text-3xl font-bold text-center pt-2">
     <Link to='/product/men' className='mr-4 underline'>Men's Collection</Link>
      <Link to='/product/women'className='underline' >Women's Collection</Link>
      <Outlet></Outlet>
    </div>
  )
}

export default Product
