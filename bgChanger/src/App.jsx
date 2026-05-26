import { useState } from 'react'

import './App.css'

function App() {
  const [color,setColor ] = useState("grey")

  return (
    <>
      <div  >
          <button className='btn'
           onClick={()=>{setColor('purple')}}>purple
           </button>
            <button className='btn'
           onClick={()=>{setColor('green')}}>green
           </button>
            <button className='btn'
           onClick={()=>{setColor('blue')}}>blue
           </button>
            <button className='btn'
           onClick={()=>{setColor('green')}}>green
           </button>
      </div>
     <div className='center'>
        <div className='innerDiv'  style={{backgroundColor: color}}></div>
     </div>
    </>
  )
}

export default App
