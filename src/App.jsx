import React, { useState } from 'react'

const App = () => {
  const [question , setquestion]=useState('')
  const[loading, setloading]=useState(false)

  const handlequestion= async()=>{
    if(loading || !question) return
    setloading(true)
    try {
      let response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyBB2QDwNlKQsC4vvyhCTqHGSeTTxio7ajQ",
      {
        method:"POST",
        headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents:[{
           parts: [{ text: question }],
        }]
      })
      }
    )
    const data=await response.json();
    console.log("full response",data);
    } catch (error) {
      console.log("erroe",error);
      
    }finally{
      setloading(false)
    }
    
    
   
  }
  return (
    <div className='grid grid-cols-5 h-screen text-center'>
      <div className='col-span-1 bg-zinc-700 '>
        
      </div>
      <div className='col-span-4 p-10'>
        <div className='conatiner h-120'>
        {loading && <p className='animate-pulse'>Thinking....</p>}
        </div>
        <div className='bg-zinc-800 w-1/2 text-white m-auto p-2 pr-5 rounded-4xl border border-zinc-500 flex'>
          <input type="text" className='h-full w-full p-3 outline-none' placeholder='Ask me Anything'value={question} onChange={(Event)=>setquestion(Event.target.value)}/>
          <button className='cursor-pointer' onClick={handlequestion}>Ask</button>
        </div>
      </div>
    </div>
  )

}
export default App
 