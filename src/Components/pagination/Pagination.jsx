import React from 'react'

export default function Pagination({numOfPages,handelPages,currntPage}) {
    return (
        <>
            <ul className='flex gap-5 justify-center p-3 '>
                {Array.from({ length: numOfPages }, (_, i)=><li onClick={()=>handelPages(i+1)} className={`${currntPage==i+1?"bg-amber-600":""} border-2 border-amber-600 p-2 cursor-pointer rounded-4xl`}>{i + 1}</li>)}
            </ul>
        </>
    )
}
