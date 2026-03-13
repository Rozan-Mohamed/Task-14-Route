import React from 'react'
import { useParams } from 'react-router'
import data from "../../../posts.json"

export default function BlogDetails() {
  const {posts}=data
  const {id}=useParams();
  const mypost=posts.find((item)=>item.id==id)

  return (
    <section>
      <img src={mypost.image} className="w-full" alt="" />
      <h1 className='text-amber-600 text-lg'>{mypost.title}</h1>
      <p>{mypost.content}</p>
                

    </section>
  )
}
