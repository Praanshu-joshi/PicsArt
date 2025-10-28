/** @format */

import { PageContext, LimitContext } from "../Context";
import { useContext } from "react";

const Footer = (props) => {
  const { page, setpage } = useContext(PageContext);
  const { limit, setlimit } = useContext(LimitContext);
  const { arr, setarr } = props;
  const bck = () => {
    setarr([]);

    setpage(page - 1);
  };

  const fwd = () => {
    setarr([]);
    setlimit(21);
    setpage(page + 1);
  };

  return (
    <div className='bg-black  h-[7%] w-full font-bold text-white flex justify-center gap-5 items-center text-2xl p-4 absolute bottom-0'>
      <button
        className={`border-2 rounded-2xl border-red-500 w-20 bg-transparent text-red-400 font-semibold transition-all duration-300 ${
          page == 1
            ? "opacity-50 active:scale-100"
            : "opacity-100 active:scale-95 hover:scale-105 hover:text-red-300"
        } cursor-pointer shadow-[0_0_8px_#ff4d4d] hover:shadow-[0_0_18px_#ff0000]`}
        disabled={page == 1}
        onClick={bck}>
        Prev
      </button>

      <p
        style={{
          textShadow: "0 0 4px #ff4d4d, 0 0 8px #ff1a1a, 0 0 12px #ff0000",
        }}>
        Page {page}
      </p>
      <button
        className='border-2 rounded-2xl border-red-500 w-20 bg-transparent text-red-400 font-semibold transition-all duration-300 active:scale-95 cursor-pointer shadow-[0_0_8px_#ff4d4d] hover:scale-105 hover:text-red-300 hover:shadow-[0_0_18px_#ff0000]'
        onClick={fwd}>
        Next
      </button>
    </div>
  );
};

export default Footer;
