import axios from 'axios'
import {useParams} from 'react-router-dom'
import {useQuery} from '@tanstack/react-query'
import type { IData } from '../Types/IData'


const ProductDetails = () => {
        const { id } = useParams<{ id: string }>();

    const fetchProductById=async ()=>{
        const res=await axios.get<IData>(`https://fakestoreapi.com/products/${id}`)
        return res.data;
    }

    const {data}=useQuery<IData>({queryKey: ['productid'], queryFn: fetchProductById })

  return (
    
    <div>
        {
            <div>
                <img src={data?.image} alt={data?.title} />
                <h1>{data?.title}</h1>
                <h2>{data?.category}</h2>
                <p>{data?.description}</p>
                <p>Price: {data?.price} $</p>
            </div>
        }
    </div>
  )
}

export default ProductDetails


