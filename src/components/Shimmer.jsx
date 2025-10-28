const Shimmer = () => {

  const shimmerArray = Array(18).fill(0);

  return (
    <div className="flex flex-wrap gap-2 p-5 justify-center">
      {shimmerArray.map((_, idx) => (
        <div
          key={idx}
          className="h-40 w-50 border-2 rounded-2xl bg-white overflow-hidden animate-pulse"
        >
          
          <div className="h-[85%] w-full bg-gray-300"></div>

       
          <div className="h-[15%] bg-gray-200 flex justify-center items-center">
            <div className="h-3 w-1/2 bg-gray-300 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Shimmer;
