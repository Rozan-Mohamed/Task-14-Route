import React from 'react'

export default function CategItem({item,handelCateg,currentCateg}) {
  return (
    <li onClick={()=>handelCateg(item)} className={`cursor-pointer p-1 rounded-lg ${currentCateg==item?'bg-amber-700  ':""}`}>{item}</li>
  )
}
