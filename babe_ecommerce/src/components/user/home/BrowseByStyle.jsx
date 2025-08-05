import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useApi from '../../../hooks/useApi';
import endpoints from '../../../api/endpoints';

function BrowseByStyle() {
    const navigate=useNavigate();
    const {get}=useApi();
    const [categories,setCategories]=useState([])
    useEffect(()=>{
         fetchCategories();
    },[])

    const fetchCategories=async()=>{
      try {
         const response=await get(endpoints.getTop5MainCategories);
         setCategories(response.data)

      } catch (error) {
        console.log("Error For Fetching Categories",error)
      }
    }

  return (
    <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gray-200 p-12 rounded-2xl">
            <h2
              className="text-3xl md:text-4xl font-bold text-center mb-10"

            >
              BROWSE BY DRESS STYLE
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
              {[
                { label: "Casual", span: "col-span-1", image: "/photo/casual.jpg" },
                { label: "Formal", span: "md:col-span-2", image: "/photo/formal.jpg" },
                { label: "Party", span: "md:col-span-2", image: "/photo/Party.jpg" },
                { label: "Gym", span: "col-span-1", image: "/photo/dressStyle4.png" },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`rounded-[20px] overflow-hidden shadow-sm flex items-center justify-center bg-cover bg-center h-48 sm:h-56 md:h-64 ${item.span}`}
                  style={{ backgroundImage: `url('${item.image}')` }}
                >
                  <span
                    className="p-4 text-white text-xl font-semibold bg-black/50 rounded"
                    style={{ fontFamily: "satosi_bold, sans-serif" }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
  )
}

export default BrowseByStyle