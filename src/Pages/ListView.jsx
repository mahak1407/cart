import { useEffect, useState } from "react"
import { IndianRupee, Star, Stars } from "lucide-react"
import { useCart } from "./CartContext"
import Api from "../Api"
const Listview = () => {
    const [product, setproduct] = useState([])
    const [loading, setloading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            const data = await Api(`https://fakestoreapi.com/products`);
            if (data) {
                setproduct(data);
                setloading(false)
            }
            else {
                console.error("No data")
                setloading(false)
            }
        };
        fetchData();
    }, []);




    return (
        <>


            {loading ? (
                <div className="text-5xl text-red">Loading Data.....</div>
            ) : (<div className="flex flex-col gap-6 mt-6">
                {product.map((item) => (


                    <div key={item.id} className="">
                        <div className="p-4 flex text-left">
                            <div>      <img className="w-full h-62 object-contain mb-4" src={item.image} /></div>
                            <div className="mt-16 ml-10">  <h2 className="text-xl  ">{item.category}</h2>
                                <h2 className="text-xl  "><div className="flex "><IndianRupee /><p>{item.price}</p></div></h2>
                                <h2 className="text-xl"><div>{item.description}</div></h2></div>



                        </div>
                    </div>

                ))}
            </div>)}


        </>
    )
}
export default Listview


