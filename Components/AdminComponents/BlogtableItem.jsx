import { assets } from '@/Assets/assets'
import Image from 'next/image'
import React from 'react'

const BlogtableItem = ({ authorImg, title, author, date, deleteBlogs, mongoId }) => {

    const blogData = new Date(date);
    return (
        <tr className='bg-white border-b'>
            <th scope='row' className='items-center gap-3 hidden sm:flex px-6 py-4 font-medium text-gray-900 whitespace-nowrap'>
                <Image src={authorImg ? authorImg : assets.profile_icon} width={40} height={40} alt='' />
                <p>{author ? author : "No author"}</p>
            </th>
            <td className='px-6 py-4'>
                {title ? title : "no title"}
            </td>
            <td className='px-6 py-4'>
                {blogData.toDateString()}
            </td>
            <td
                onClick={() => {
                    console.log("Deleting blog with id:", mongoId);
                    deleteBlogs(mongoId);
                }}
                className='px-6 py-4 cursor-pointer'
            >
                x
            </td>

        </tr>
    )
}

export default BlogtableItem