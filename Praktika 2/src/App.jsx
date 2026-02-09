import Card from './components/Card/Card.jsx'
import './App.css'
import Header from './components/Header/Header.jsx'
import { useState } from 'react'
import data from './data/character.js'
function App() {

  const [list,setList] = useState(data)

  return (
    <>
    <Header></Header>
      <div className='container'>
      {list.map(item=>(
        <Card key={item.id}
        name={item.name}
        age= {item.age}
        job= {item.job} 
        img= {item.img}  />
      ))}
      </div>
    </>
    
  )
}

export default App
