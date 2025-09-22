'use client'
import { assets } from '@/Assets/assets'
import axios from 'axios'
import Image from 'next/image'
import React, { useState } from 'react'
import toast from 'react-hot-toast'

const page = () => {

    const [image, setImage] = useState();
    const [data, setData] = useState({
        title: '',
        description: '',
        category: 'Startup',
        author: 'Alex Bennett',
        authorImg: '/author_img.png'
    })

    const onChangeHandler = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setData(form => ({ ...form, [name]: value }));
    }

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('title', data.title);
            formData.append('description', data.description);
            formData.append('category', data.category);
            formData.append('author', data.author);
            formData.append('image', image);
            formData.append('authorImg', data.authorImg);
            const response = await axios.post('/api/blog', formData);
            toast.success(response.data.msg);
            setImage(false);
            // setData({
            //     title: '',
            //     description: '',
            //     category: 'Startup',
            //     author: 'Alex Bennett',
            //     authorImg: '/author_img.png'
            // })
        }
        catch (error) {
            toast.error('Something Went Worng');
        }
    }
    return (
        <>
            <form onSubmit={onSubmitHandler} className='pt-5 px-5 sm:pt-12 sm:pl-16'>
                <p className='text-xl'>Upload thumbnail</p>
                <label htmlFor="image">
                    <Image className='mt-4 cursor-pointer' src={!image ? assets.upload_area : URL.createObjectURL(image)} width={140} height={70} alt='' />
                </label>
                <input onChange={(e) => setImage(e.target.files[0])} type="file" id='image' hidden required />
                <p className='text-xl mt-4'>Blog title</p>
                <input name='title' onChange={onChangeHandler} value={data.title} className='w-full sm:w-[500px] mt-4 px-4 py-3 border border-gray-500' type="text" placeholder='Type here' required />
                <p className='text-xl mt-4'>Blog description</p>
                <textarea name='description' onChange={onChangeHandler} value={data.description} className='w-full sm:w-[500px] mt-4 px-4 py-3 border border-gray-500' type="text" placeholder='Write content here' rows={6} required />
                <p className='text-xl mt-4'>Blog category</p>
                <select name='category' onChange={onChangeHandler} value={data.category} className='w-50 mt-4 px-4 py-3 border text-gray-500 cursor-pointer'>
                    <option value="Startup">Startup</option>
                    <option value="Technology">Technology</option>
                    <option value="Lifestyle">Lifestyle</option>
                </select>
                <br />
                <button type='submit' className='mt-8 w-40 h-12 bg-black text-white cursor-pointer'>ADD</button>
            </form>
        </>
    )
}

export default page