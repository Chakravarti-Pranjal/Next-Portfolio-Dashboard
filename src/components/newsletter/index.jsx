import Image from 'next/image'
import React from 'react'

const data = [
    {
        id: 1,
        email: 'Info@gamil.com',
        date: '24-05-2025'
    },
    {
        id: 2,
        email: 'Info@gamil.com',
        date: '24-05-2025'
    },
    {
        id: 3,
        email: 'Info@gamil.com',
        date: '24-05-2025'
    },
]

const NewsLetter = () => {
  return (
    <div className='w-full bg-white p-2 md:p-6 rounded-lg border border-gray-200 shadow-md '>
      <h2 className='text-2xl font-semibold text-black mb-6'>Newsletter</h2>
      <div className="">
            {/* Table Header */}
        <div className="flex gap-18 md:gap-0 md:grid md:grid-cols-3 bg-black text-white px-4 py-3 rounded-lg w-full">
                <div className="">S.N.</div>
                <div className="flex gap-1 items-center">
                <Image src='/icons/email.svg' alt='email' width={20} height={5} />
                Email</div>
                <div className="flex gap-1 items-center">
                <Image src='/icons/date.svg' alt='email' width={25} height={5} />
                Date</div>
            </div>

            {/* Table Data */}
            {data.map((item, index)=>(
                <div key={index} className="flex gap-14 md:gap-0 md:grid md:grid-cols-3 text-black  px-4 py-3 w-full">
                <div className="">{item.id}.</div>
                <div className="">{item.email}</div>
                <div className="">{item.date}</div>
            </div>
            ))}
            
        </div>
    </div>
  )
}

export default NewsLetter
