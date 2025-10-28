import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="bg-black h-[10%] w-full font-bold text-white flex justify-between items-center text-3xl pl-12 pr-14" >
      <h1
  className="text-red-400 text-5xl font-bold flex"
  style={{
    textShadow:
      "0 0 4px #ff4d4d, 0 0 8px #ff1a1a, 0 0 12px #ff0000",
  }}
>
  <img src="https://www.pngkey.com/png/full/260-2604601_largest-collection-of-free-to-edit-colorful-colors.png" className='h-12 'alt="" />
  <p>Pics Art</p>
</h1>

      <ul className="flex gap-6">
        <li style={{
    textShadow: "0 0 4px #ff4d4d, 0 0 8px #ff1a1a, 0 0 12px #ff0000",
  }}
  onMouseEnter={(e) => {
    e.target.style.textShadow =
      "0 0 12px #ff4d4d, 0 0 25px #ff1a1a, 0 0 45px #ff0000, 0 0 60px #ff0000";
    e.target.style.transform = "scale(1.1)";
  }}
  onMouseLeave={(e) => {
    e.target.style.textShadow =
      "0 0 4px #ff4d4d, 0 0 8px #ff1a1a, 0 0 12px #ff0000";
    e.target.style.transform = "scale(1)";
  }}><Link to="/">Home</Link></li>
        <li style={{
    textShadow: "0 0 4px #ff4d4d, 0 0 8px #ff1a1a, 0 0 12px #ff0000",
  }}
  onMouseEnter={(e) => {
    e.target.style.textShadow =
      "0 0 12px #ff4d4d, 0 0 25px #ff1a1a, 0 0 45px #ff0000, 0 0 60px #ff0000";
    e.target.style.transform = "scale(1.1)";
  }}
  onMouseLeave={(e) => {
    e.target.style.textShadow =
      "0 0 4px #ff4d4d, 0 0 8px #ff1a1a, 0 0 12px #ff0000";
    e.target.style.transform = "scale(1)";
  }}><Link to="/about">About</Link></li>
        <li style={{
    textShadow: "0 0 4px #ff4d4d, 0 0 8px #ff1a1a, 0 0 12px #ff0000",
  }}
  onMouseEnter={(e) => {
    e.target.style.textShadow =
      "0 0 12px #ff4d4d, 0 0 25px #ff1a1a, 0 0 45px #ff0000, 0 0 60px #ff0000";
    e.target.style.transform = "scale(1.1)";
  }}
  onMouseLeave={(e) => {
    e.target.style.textShadow =
      "0 0 4px #ff4d4d, 0 0 8px #ff1a1a, 0 0 12px #ff0000";
    e.target.style.transform = "scale(1)";
  }}> <Link to="/contact">Contact Us</Link></li>
      
      </ul>
      
    </div>
  )
}

export default Navbar
