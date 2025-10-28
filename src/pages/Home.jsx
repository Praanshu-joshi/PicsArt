import { useState,useEffect,useContext } from "react"
import Card from "../components/Card"
import axios from'axios'
import { PageContext,LimitContext} from "../Context"
import Shimmer from "../components/Shimmer"
const Home = (props) => {

  const {page,setpage}=useContext(PageContext);
  const{limit,setlimit}=useContext(LimitContext)
 



  const {arr,setarr}=props



  const getData=async()=>{
    const {data}= await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`)
    setarr(data)
  }

   const changelimit = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    if (scrollTop + clientHeight >= scrollHeight - 5) {
      // reached bottom (small margin for safety)
      setlimit((prev) => prev + 5);
      console.log("Bottom reached! Limit increased.");
    }
  };
  useEffect(()=>{
      getData();
  },[limit,page])




    // shimmer ui
    if(arr.length==0){
      return(
        <Shimmer></Shimmer>
      )
    }










  return (
    <div className='h-[80%] w-full overflow-auto flex gap-8 p-12 flex-wrap shrink-0 noscroll' onScroll={changelimit}>
    
      {
        arr.map((ele,idx)=>{
            return(
              <Card key={idx} data={ele}></Card>
            )
        })
      }

    </div>
  )
}

export default Home
