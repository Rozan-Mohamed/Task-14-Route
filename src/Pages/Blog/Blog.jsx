import React, { useState } from 'react'
import data from "../../../posts.json"
import CategItem from '../../Components/CategItem/CategItem'
import { IoIosList } from "react-icons/io";
import { IoGrid } from "react-icons/io5";
import Pagination from '../../Components/pagination/Pagination';
import { Link } from 'react-router-dom';


export default function Blog() {
  const { categories, posts } = data;
  const [display, setdisplay] = useState("grid");
  const [currentCateg, setcurrentCateg] = useState("جميع المقالات")
  const [search, setsearch] = useState("")
  const [currntPage, setcurrntPage] = useState(1)

  function handelCateg(value) {
    setcurrentCateg(value)
  }

  function handelPages(value) {
    setcurrntPage(value)
  }




  const filteration = posts.filter((item) => {
    return currentCateg == item.category || currentCateg == "جميع المقالات"
  }).filter((item) => {
    return item.title.includes(search);
  })

  const numOfPages = Math.ceil(filteration.length / 6);
  const lastIndex = currntPage * 6;
  const firstIdx = lastIndex - 6;
  const finalPosts = filteration.slice(firstIdx, lastIndex)

  const allCategories = [...categories.map((item) => item.name), "جميع المقالات"];



  return (
    <section>
      <div className='text-center my-5'>
        <h1 className=' text-amber-600 text-7xl '>Blog</h1>
      </div>

      <div className='my-5'>
        <div className='flex flex-row-reverse justify-between items-center '>
          <ul className='flex flex-row-reverse gap-7'>
            {allCategories.map((item) => <CategItem handelCateg={handelCateg} currentCateg={currentCateg} key={item} item={item} />)}
          </ul>

          <input value={search} onChange={(e) => setsearch(e.target.value)} type="text" className='border-amber-600 border-2 p-2 rounded-2xl' placeholder='ابحث في المقالات...' />
        </div>
      </div>

      <div className='py-5 flex justify-between items-center'>
        <span>عرض {filteration.length} مقالات</span>

        <div className='py-5 flex gap-3 '>
          <IoIosList onClick={() => setdisplay('list')} className={`cursor-pointer ${display == 'list' ? 'text-amber-600' : ''}`} size={28} />
          <IoGrid onClick={() => setdisplay('grid')} className={`cursor-pointer ${display == 'grid' ? 'text-amber-600' : ''}`} size={28} />
        </div>

      </div>

      <div className='py-6'>
        <div className='grid grid-cols-3 gap-7'>
          {finalPosts.map((item) => <>
            <div className={`${display === "grid" ? "col-span-1 flex-col" : "col-span-3"} bg-gray-800 flex  items-start`}>
              <Link to={`/blog/${item.id}`}>
                <div className={`${display === "grid" ? "col-span-1 flex-col" : "col-span-3"} bg-gray-800 flex  items-start`}>
                  <img src={item.image} className={`${display == "grid" ? "w-full" : "w-80"}`} alt="" />
                  <div className='p-4 '>
                    <h3>{item.title}</h3>
                  </div>
                </div>

              </Link>
            </div>

          </>)}

        </div>

      </div>

      <div>
        <Pagination key={numOfPages} currntPage={currntPage} handelPages={handelPages} numOfPages={numOfPages} />
      </div>
    </section>
  )
}

