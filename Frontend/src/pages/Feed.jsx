import React, { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'

const Feed = () => {
    const [post, setpost] = useState([{
        _id : "1",
        image : "https://plus.unsplash.com/premium_photo-1670787505459-5ec84cc48762?q=80&w=986&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        caption : "Beautiful Girl with red background litting the fire"
    }
    ])
    useEffect(()=>{
        axios.get("http://localhost:3000/post").
        then((res)=>{
            setpost(res.data.posts);
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])
  return (
    <section className='feed-section'>
        <h1>Feed Section</h1>
        {
            post.length > 0 ? (
                post.map((post)=>(
                    <div key = {post._id} className='post-card'>
                        <img src={post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                ))
            ):(
              <h1>No post available</h1>
            )
        }
    </section>
  )
}

export default Feed