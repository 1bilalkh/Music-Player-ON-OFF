import React from 'react'
//import { Play } from 'lucide-react';
//import { useState } from 'react';

function App() {
  
  const onFileSelect = (e) =>{
      const files = e.target.files
      console.log(files)
  }
  return (
    <div className='bg-slate-900 min-h-screen'>
        <div className='w-6/12 mx-auto flex flex-col pt-6'>
            <button className='transition duration-300 hover:scale-110 justify-center gap-2 text-center active:scale-80 flex items-center p-8 py-4 rounded-2xl bg-slate-800 text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-full py-2.5 focus:outline-none '>
                <Plus /> Add Files
                <input multiple
                  type='file' accept='audio/'
                  onChange={onFileSelect}
                   className='opacity-0 absolute top-0 left-0 w-full h-full rounded-2xl' />
            </button>
        </div>
    </div>
  )
}

export default App