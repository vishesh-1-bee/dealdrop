"use client"
import { Button, Input } from '@base-ui/react'
import { Loader2 } from 'lucide-react';
import React, { useState } from 'react'

const AddproductForm = ({user}) => {
    const [url , setUrl] = useState("");
    const [loading , setLoading] = useState(false);
    const [error , setError] = useState("");

    const handleSubmit = async(e)=>{
      e.preventDefault();
      setLoading(true);
      console.log(url);
      
    }
  return (
    <>
    <form onSubmit={handleSubmit} className='w-full mx-auto max-w-xl'>
        <div className='flex flex-col sm:flex-row gap-2 justify-center item-center'>
          <Input
          type='url'
          value={url}
          onChange={(e)=>setUrl(e.target.value)}
          placeholder='Enter product URL here'
          className="h-12 w-2/3 text-lg p-2 border-gray-300 focus:ring-2 focus:ring-orange-500 rounded-lg"
          required
          disabled={loading}/>
        <Button className=" text-lg text-white bg-orange-500 px-8  rounded-lg cursor-pointer h-10 sm:h-12" 
        type="submit" disabled={loading}>

          {loading? (
            <>
            <Loader2 className="animate-spin h-4 w-4" />
            Scraping...</>
          ):"Track price"}
        </Button>
        </div>
    </form>

    {/* model for the login */}
     
    </>
  )
}

export default AddproductForm