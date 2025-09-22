'use client'

import EmailtableItem from '@/Components/AdminComponents/EmailtableItem';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';

const page = () => {
  const [emailData, setEmailData] = useState([]);
  const fetchEmails = async () => {
    const response = await axios.get('/api/email');
    setEmailData(response.data.emails)
  }

  const deleteEmail = async (mongoId) => {
     try{
      const response = await axios.delete('/api/email' , {
      params : {
        id : mongoId
      }
     })
     toast.success(response.data.msg);
     fetchEmails();
  }
  catch(error){
    toast.error("Error")
  }
     }

  useEffect(() => {
    fetchEmails();
  }, []);
  return (
    <div className='flex-1 pt-5 px-5 sm:pt-12 sm:pl-16'>
      <h1>All Subscriptions</h1>
      <div className='relative max-w-[600px] h-[80vh] overflow-x-auto mt-4 border border-gray-400 scrollbar-hide'>
        <table className='w-full text-sm text-gray-500'>
          <thead className='text-xs text-left text-gray-700 uppercase bg-gray-50'>
            <tr>
              <th scope='col' className='px-6 py-3'>Email Subscription</th>
              <th scope='col' className='hidden sm:block px-6 py-3'>Date</th>
              <th scope='col' className='px-6 py-3'>Action</th>
            </tr>
          </thead>
          <tbody>
            {
              emailData.map((item, index) => {
                return <EmailtableItem key={index} email={item.email} date={item.date} deleteEmail={deleteEmail} mongoId={item._id}/>
              })
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default page