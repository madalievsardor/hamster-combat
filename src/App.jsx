import React, { useState } from 'react'

const App = () => {

  return (
    <div className='flex flex-col w-[600px] mx-auto  gap-4 justify-between'>
      <div className='flex items-center gap-2 text-center justify-center py-5'>
        <div className='bg-base-300 py-2 px-10 rounded-lg flex flex-col items-center'>
          <p>Earn per tap</p>
          <div className='flex items-center gap-1'>
            <img className='w-8' src="https://pngimg.com/d/coin_PNG36871.png" alt="" />
            <p>+20</p>
          </div>
        </div>
        <div className='bg-base-300 py-2 px-10 rounded-lg flex flex-col items-center'>
          <p>Profit per hour</p>
          <div className='flex items-center gap-1'>
            <img className='w-8' src="https://pngimg.com/d/coin_PNG36871.png" alt="" />
            <p>+20k</p>
          </div>
        </div>
      </div>
      <div className='space-y-5'>
        <div className='flex items-center gap-1 justify-center'>
          <img className='w-16' src="https://pngimg.com/d/coin_PNG36871.png" alt="" />
          <p className='text-6xl font-bold'>123123</p>
        </div>
        <div className='flex items-center justify-between'>
          <p>Silver</p>
          <p>Level 9/9</p>
        </div>
        <div className='w-full'>
          <progress className="progress progress-primary " value="70" max="100"></progress>
        </div>
      </div>
      <div onClick={incrementCoin} className='bg-primary/30 border-8 border-primary rounded-full active:scale-90 transition-all flex items-center justify-center mx-auto size-80'>
        <img className='w-80' src="https://pngimg.com/d/hamster_PNG14.png" alt="" />
      </div>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <img className='w-8' src="https://emojio.ru/images/apple-b/26a1.png" alt="" />
          <p>100/100</p>
        </div>
        <div className='flex items-center gap-2'>
          <img className='w-8' src="https://png.pngtree.com/png-vector/20250518/ourmid/pngtree-cartoon-rocket-ship-taking-off-against-a-transparent-background-ready-for-png-image_16314515.png" alt="" />
          <p>Boos</p>
        </div>
      </div>
    </div>
  )
}

export default App