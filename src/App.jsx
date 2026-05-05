import React, { useContext, useEffect, useState } from 'react'
import Navbar from './comp/Navbar'
import News from './pages/News'
import { ThemeContext } from './context/Themecontext'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  let [articles, setArticles] = useState([])
  let {theme} = useContext(ThemeContext)

  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme)},
    [theme])

    return (
    <BrowserRouter>
<Navbar setArticles= {setArticles}/>
<Routes>
  <Route path='/general' element={<News country='us' category='general' articles={articles} setArticles={setArticles}/>} />
</Routes>
<Routes>
  <Route path='/business' element={<News country='us' category='business' articles={articles} setArticles={setArticles}/>} />
</Routes>
<Routes>
  <Route path='/entertainment' element={<News country='us' category='entertainment' articles={articles} setArticles={setArticles}/>} />
</Routes>
<Routes>
  <Route path='/health' element={<News country='us' category='health' articles={articles} setArticles={setArticles}/>} />
</Routes>
<Routes>
  <Route path='/science' element={<News country='us' category='science' articles={articles} setArticles={setArticles}/>} />
</Routes>
<Routes>
  <Route path='/sports' element={<News country='us' category='sports' articles={articles} setArticles={setArticles}/>} />
</Routes>
<Routes>
  <Route path='/technology' element={<News country='us' category='technology' articles={articles} setArticles={setArticles}/>} />
</Routes>
      
    </BrowserRouter>
  )
}

export default App
