import React, { useEffect } from 'react'
import axios from 'axios';
import NewsCard from '../comp/NewsCard';

function News({country, category, articles, setArticles}) {

  const fetchAllNews = async()=> {
    try {
      //step 1 log api key
            console.log("API Key from Vercel:", import.meta.env.VITE_API_KEY);
      const res = await axios.get(`https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`)

      setArticles(res.data.articles);
      console.log("Fetched articles:", res.data.articles);

      } catch (error) {
      console.log("Fetch error:", error);      }
  }

  useEffect(()=>{
  fetchAllNews()
  }
    ,[category])


  return (
    <div className=' bg-gray-200 dark:bg-gray-800 py-24 px-4 md:px-0'>

<div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-7'>
  {
    articles.map((article, index)=>
    {
      return <NewsCard key={index} article={article}/>
    })
  }
</div>

    </div>
  )
}

export default News
