import React from 'react'
import Charts from '../ui/chart'

const countData = [
    {
        title: "Total Services",
        count: 123
    },
    {
        title: "Total Services",
        count: 123
    },
    {
        title: "Total Services",
        count: 123
    },
    {
        title: "Total Services",
        count: 123
    }
]

const Dashboard = () => {
  return (
    <div className='w-full'>
      {/*Count section */}
        <div className='w-full text-black grid md:grid-cols-4 grid-cols-2  gap-3 mb-5'>
          {countData.map((item,index) => (
            <div className='bg-[#96DD7C4F] rounded-2xl py-6 px-6 w-full'>
                <p className="font-semibold text-xl">{item.title}</p>
                <h2 className='text-[#217900] font-extrabold text-5xl'>{item.count}</h2>
            </div>
          ))} 
        </div>

        <Charts />
    </div>
  )
}

export default Dashboard
