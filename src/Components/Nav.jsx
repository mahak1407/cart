import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import { LayoutGrid, List } from "lucide-react"
import { useCart } from "../Pages/CartContext"
import { ShoppingCart } from "lucide-react"
const Nav = () => {
    const navigate = useNavigate()
    const { cartCount } = useCart();
    return (
        <>
            <div className={`flex flex-row bg-black text-white  h-16 items-center px-10`}>
                <div className={`flex gap-10 w-full text-xl `}>
                    <div className="font-bold text-white ml-70 mt-2">Product Store</div>
                    <div className="rounded-2xl flex justify-center gap-14 w-103 p-2.5 ml-88">
{/*                       
                        <button onClick={() => navigate("/")} className="bg-blue-900 rounded p-1 w-30"><LayoutGrid /> </button>
                        <button onClick={() => navigate("/listview")} className="bg-green-900 rounded p-1 w-30"><List /> </button> */}
                    </div>
                    <div>
                        Cart Count: <span className="bg-red-500 px-2 py-1 ml-1">{cartCount}</span>
                    </div>

                </div>
            </div>
         

        </>
    )
}
export default Nav





