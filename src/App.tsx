import type { IData } from "./Types/IData"
import axios from "axios"
import {useQuery} from '@tanstack/react-query'
import ProductList from "./components/ProductList"



function App() {

  const fetchProducts= async() : Promise<IData[]> =>{
    const res= await axios.get("https://fakestoreapi.com/products")
      return res.data;
  }

  const {data}=useQuery<IData[]>({queryKey: ['product'] , queryFn: fetchProducts})

  if(!data) return <p>Loading...</p>
 
  return (
    <>
      <div>
        <ProductList data={data} />
      </div>
    </>
  )
}



export default App
