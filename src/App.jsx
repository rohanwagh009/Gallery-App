import React, { useEffect } from "react";
import axios from "axios";
import { useState } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=30`
    );
    setUserData(response.data);
  };

  useEffect(function () {
    getData();
  }, [index]);

  let printUserData = (
    <h3 className="text-gray-400 absolute text-xs">LOADING....</h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <a href={elem.url} target="_blank">
            <div className="h-40 w-44 overflo-hidden rounded-xl">
              <img
                className="h-full w-full object-cover bg-white"
                src={elem.download_url}
                alt=""
              />
            </div>
            <h2 className="font-bi=old text-lg">{elem.author}</h2>
          </a>
        </div>
      );
    });
  }

  return (
    <div className="min-h-screen overflow-auto  bg-black text-white">
      <div className="flex flex-wrap gap-2 p-2">{printUserData}</div>

      <div className="flex justify-center gap-6 items-center p-4">
        <button 
        onClick={()=>{
          if(index > 1){
            setIndex(index - 1);
          }
        }}
        className="bg-amber-400 text-sm cursor-pointer text-black rounded px-4 py-2">
          Prev
        </button>
        <button 
        onClick={()=>{
          setIndex(index+1)
        }}
        className="bg-amber-400 text-black rounded text-sm cursor-pointer px-4 py-2">
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
