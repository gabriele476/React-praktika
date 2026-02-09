
import './Card.css'

function Card(props) {


  return (
    <>
      <div className='card'>
        <h3>{props.name}</h3>
        <img src={props.img} alt="" />
        <ul>
            <li>{props.name}</li>
            <li>{props.age}</li>
            <li>{props.job}</li>
        </ul>
      </div>
    </>
    
  )
}

export default Card
