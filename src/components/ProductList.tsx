import type { IData } from '../Types/IData'
import {useNavigate} from 'react-router-dom'

const ProductList = ({data}:{data: IData[]}) => {
  const navigate=useNavigate();
  return (
    <div className=' grid grid-cols-1 md:grid-cols-3 gap-6 '>
        {
            data?.map((q)=>(
                <div key={q.id} className=' border-lg p-4 shadow hover:shadow-lg bg-gray-800 rounded-2xl'>
                    <img src={q.image} alt={q.title}  className=' object-contain'/>
                    <h2>{q.title}</h2>
                    <p>{q.description}</p>
                    <p>{q.price}</p>
                    <button onClick={()=>{navigate(`/products/${q.id}`)}}>See Details</button>
                </div>
            ))
        }
    </div>
  )
}

export default ProductList