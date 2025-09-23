"use client"
import { assets } from '@/Assets/assets';
import Footer from '@/Components/Footer';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'

const page = ({params}) => {

    const [data , setData] = useState(null);

    const fetchBlogData = async () => {
        const response = await axios.get('/api/blog' , {
            params : {
                id : params.id
            }
        })
        setData(response.data)
        
    }

    useEffect(() => {
        fetchBlogData();
    }, []);

  return (data?<>
    <div className='bg-gray-200 py-5 px-5 md:px-12 lg:px-28'>
        <div className='flex justify-between items-center'>
            <Link href='/'>
            <Image src={assets.logo} width={180} alt='' className='w-[130px] sm:w-auto'/>
            </Link>
        <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-black shadow-[-7px_7px_0px_#000000]'>Get Started <Image src={assets.arrow} alt=''/></button>
        </div>
        <div className='text-center my-24'>
            <h1 className='text-2xl sm:text-5xl font-semibold max-w-[700px] mx-auto'>{data.title}</h1>
            <Image className='mx-auto mt-6 border border-white rounded-full' src={data.authorImg} width={60} height={60} alt=''/>
            <p className='mt-1 pb-2 text-lg mx-w-[740px] mx-auto'>{data.author}</p>
        </div>
    </div>
    <div className='mx-5 max-w-[800px] sm:mx-auto mt-[-100px] mb-10'>
        <Image className='border-4 border-white' src={data.image} width={1280} height={720} alt=''/>
        <h1 className='my-8 text-[26px] font-semibold'>Introduction</h1>
        <p>{data.description}</p>
        <h3 className='my-5 text-[18px] font-semibold'>Step 1: Self-Reflection and Goal Setting</h3>
        <p className='my-3'>Explore the power of self-reflection and goal setting to unlock personal growth. Learn how evaluating your progress and defining clear objectives can transform your life.</p>
        <h3 className='my-5 text-[18px] font-semibold'>Step 2: Improve Yourself</h3>
        <p className='my-3'>Take charge of your growth and unlock your full potential. Learn strategies and habits that help you continuously improve yourself every day.</p>
        <h3 className='my-5 text-[18px] font-semibold'>Step 3: Learn Something New Everyday</h3>
        <p className='my-3'>Embrace curiosity and make learning a daily habit. Discover new skills, ideas, and knowledge to keep growing every day.</p>
        <h3 className='my-5 text-[18px] font-semibold'>Conclusion : </h3>
        <p className='my-3'>Embracing self-improvement, daily learning, and clear goal setting empowers you to grow continuously. By reflecting on your progress and striving to improve, you create a path toward a more fulfilling and successful life.</p>
        <div className='my-24'>
            <p className='text-black font-semibold my-4'>Share this article on social media</p>
            <div className='flex'>
                <Image src={assets.facebook_icon} width={50} alt=''/>
                <Image src={assets.twitter_icon} width={50} alt=''/>
                <Image src={assets.googleplus_icon} width={50} alt=''/>
            </div>
        </div>
    </div>
    <Footer/>
    </>:<></>
  )
}

export default page