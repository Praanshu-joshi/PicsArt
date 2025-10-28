

const About = () => {
  return (
    <div className="h-[80%] w-full flex flex-col justify-center items-center bg-black text-red-400 rounded-3xl shadow-[0_0_25px_#ff0000] border border-red-700 p-10 transition-all duration-500 hover:shadow-[0_0_45px_#ff0000]">
  <h1 className="text-5xl font-extrabold mb-4 drop-shadow-[0_0_12px_#ff0000]">
    About
  </h1>

  <p className="text-gray-300 text-center text-lg max-w-2xl leading-relaxed">
    Welcome to <span className="text-red-500 font-semibold">Pics Art</span> — 
    a creative space where imagination meets pixels. Explore, edit, and bring 
    your artistic visions to life with stunning visuals and seamless tools.
  </p>
</div>

  )
}

export default About
