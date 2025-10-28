import React from 'react'

const data = [
    {
        id: 1,
        Fname: 'Neeraj',
        Lname: 'Singh',
        email: 'Info@gamil.com',
        date: '24-05-2025',
        subject: 'UI/UX Design',
        message : 'A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
    },
    {
        id: 2,
        Fname: 'Neeraj',
        Lname: 'Singh',
        email: 'Info@gamil.com',
        date: '24-05-2025',
        subject: 'UI/UX Design',
        message : 'A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
    },
    {
        id: 3,
        Fname: 'Neeraj',
        Lname: 'Singh',
        email: 'Info@gamil.com',
        date: '24-05-2025',
        subject: 'UI/UX Design',
        message : 'A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
    },
]


const ContactUs = () => {
  return (
    <div className="shadow-md border border-gray-10 p-2 md:p-6 rounded-lg">
      <h2 className="text-2xl font-semibold text-black mb-5">Contact Us</h2>
      <div className="">
                  {/* Table Header */}
              <div className="hidden md:grid grid-cols-5 bg-black text-white px-4 py-3 rounded-lg w-full">
                      <div className="">S.N.</div>
                      <div className="">First Name</div>
                      <div className="">Last Name</div>
                      <div className="flex gap-1 items-center">
                      Email</div>
                      <div className="flex gap-1 items-center">
                      Date</div>
                  </div>
      
                  {/* Table Data */}
                  {data.map((item, index)=>(
                    <div className='text-black bg-[#96DD7C29] mt-3 px-4 py-3 w-full rounded-lg'>
                     <div key={index} className="flex flex-wrap gap-5 md:grid md:grid-cols-5   text-lg">
                        <div className="">{item.id}.</div>
                        <div className="">{item.Fname}</div>
                        <div className="">{item.Lname}</div>
                        <div className="">{item.email}</div>
                        <div className="">{item.date}</div>
                      </div>
                      <div className="mt-3">
                        <span className="inline font-semibold text-lg">Subject :</span> {item.subject}
                      </div>
                      <div className="mt-2 font-semibold text-lg">
                        Message : 
                      </div>
                      {item.message}
                    </div>
                  ))}
                  
              </div>
    </div>
  )
}

export default ContactUs
