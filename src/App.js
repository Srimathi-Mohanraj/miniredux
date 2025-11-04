import { useSelector } from "react-redux";
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa";
import { useDispatch } from "react-redux";

function App() {

  const count = useSelector(function (state) {
    return (state.counter)
  })

  const dispatch = useDispatch()

  const handleInc = () =>{
    dispatch({type:"INC"})
  }

  const hanldeDec = ()  =>{
    dispatch({type:"DEC"})
  }



  return (
    <div className=" flex justify-center items-center h-screen">
      <div className="bg-blue-600 w-fit p-10 m-2 text-center text-2xl text-white font-bold">
        <h1>Total Number Of Students {count}</h1>
        <div className="flex justify-evenly gap-8 bg-yellow-300 text-black m-2 p-4 hover:cursor-pointer text-center w-[250px]">
          <button className="pl-2 size-15" onClick={handleInc}><FaPlus /></button>
          <button className="pr-2 size-15" onClick={hanldeDec}><FaMinus /></button>
        </div>

      </div>
    </div>

  );
}

export default App;
