// import { useEffect, useState } from "react"
// import { IndianRupee, Search } from "lucide-react"
// import { Link } from "react-router-dom"
// import { useCart } from "./CartContext"
// import Api from "../Api"
// const Productlist = () => {
//     const [product, setproduct] = useState([])
//     const { addToCart, removeFromCart } = useCart();
//     const [loading, setloading] = useState(true)
//     const [currentPage, setCurrentPage] = useState(1);
//     const [itemsPerPage] = useState(5);
//     const [search, setSearch] = useState("")

//     useEffect(() => {
//         const fetchData = async () => {
//             const data = await Api(`https://fakestoreapi.com/products`);
//             const totalpages = data.length
//             console.log("data:", length)
//             if (data) {
//                 setproduct(data);
//                 setloading(false)
//             }
//             else {
//                 console.error("No data")
//                 setloading(false)
//             }
//         };
//         const page = JSON.parse(localStorage.getItem('currentPageSimpleCrud')) || 1;
//         setCurrentPage(page);
//         fetchData();
//     }, []);

//     const LastIndex = currentPage * itemsPerPage;
//     const FirstIndex = LastIndex - itemsPerPage;



//     const currentItems = product.slice(FirstIndex, LastIndex)

//     const paginate = (pageNumber) => {
//         setCurrentPage(pageNumber);
//         storeCurrentPage(pageNumber)
//     };



//     const paginationButton = () => {
//         const totalPages = product.length / itemsPerPage
//         console.log("total:", totalPages)
//         const pageNumber = [];
//         for (let i = 1; i <= totalPages; i++) {
//             pageNumber.push(i);
//         }
//         return (
//             <div className='flex justify-center mt-5'>
//                 <button disabled={currentPage === 1}
//                     onClick={() => {
//                         if (currentPage > 1) {
//                             paginate(currentPage - 1)
//                         }
//                     }}
//                     className="px-3 py-1 mx-1 border cursor-pointer rounded-2xl bg-black text-white disabled:opacity-50">Previous</button>

//                 {pageNumber.map(number => (
//                     <button key={number}
//                         className={`p-2 w-13 rounded-2xl ${currentPage === number ? 'bg-blue-600 text-white' : 'bg-white'}`}
//                         onClick={() => paginate(number)}>
//                         {number}
//                     </button>
//                 ))}

//                 <button disabled={currentPage === totalPages}
//                     onClick={() => {
//                         if (currentPage < totalPages) {
//                             paginate(currentPage + 1);
//                         }
//                     }}
//                     className="px-3 py-1 mx-1 border  cursor-pointer rounded-2xl bg-black text-white  disabled:opacity-50">Next</button>
//             </div>
//         )
//     }

//     const storeCurrentPage = (page) => {
//         localStorage.setItem('currentPageSimpleCrud', JSON.stringify(page));
//     }
//     const handleSearch = (e) => {
//         {
//             //product.map((item) => { item.name })

//             setSearch(e.target.value)
//             console.log(e.target.value)
//         }
//     }


//     const handleCart = (event) => {
//         event.preventDefault();
//         console.log('Add to cart button clicked!');
//         const button = event.target;

//         if (button.textContent === 'Add to cart') {
//             button.textContent = 'Remove from cart';
//             button.classList.remove('bg-black');

//             addToCart();
//         } else {
//             button.textContent = 'Add to cart';
//             button.classList.remove('bg-red-600');

//             removeFromCart();
//         }
//     }

//     return (
//         <>

//             <div className="w-full h-12 flex items-center justify-center mt-2 pl-10  border-2 border-b-black">
//                  <input type="text"
//                         placeholder="Search By name "
//                         className="p-2 pl-10 w-140 rounded border-2"
//                         value={search}
//                         onChange={handleSearch} />
// <button clas>filter</button>

//             </div>

//             <div>
//                 {loading ? (
//                     <div className="text-5xl text-red">Loading Data.....</div>
//                 ) : (<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 ">
//                     {currentItems.map((item) => (
//                         <Link to={`/product/${item.id}`} key={item.id}>
//                             <div >
//                                 <div key={item.id} className="rounded-lg shadow-lg m-6 overflow-hidden h-77 ">
//                                     <div className="p-4 text-center">
//                                         <img className="w-full h-44 object-contain mb-4" src={item.image} />
//                                         <h2 className="text-xl font-semibold ">{item.category}</h2>
//                                         <h2 className="text-xl font-semibold "><div className="flex justify-center"><IndianRupee /><p>{item.price}</p></div></h2>
//                                         <button type="button"
//                                             onClick={handleCart}
//                                             className="rounded-2xl bg-red-500 text-white w-38 p-1.5 cursor-pointer">
//                                             Add to cart
//                                         </button>


//                                     </div>
//                                 </div>
//                             </div>

//                         </Link>
//                     ))}

//                 </div>)}
//                 {paginationButton()}
//             </div>



//         </>
//     )
// }
// export default Productlist


import { useEffect, useState } from "react";
import { IndianRupee } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import Api from "../Api";

const Productlist = () => {
  const [product, setProduct] = useState([]);
  const { addToCart, removeFromCart } = useCart();
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [search, setSearch] = useState("");


  useEffect(() => {
    const fetchData = async () => {
      const data = await Api(`https://fakestoreapi.com/products`);
      if (data) {
        setProduct(data);
        setLoading(false);
      } else {
        console.error("No data");
        setLoading(false);
      }
    };
    const page = JSON.parse(localStorage.getItem("currentPageSimpleCrud")) || 1;
    setCurrentPage(page);
    fetchData();
  }, []);

  const LastIndex = currentPage * itemsPerPage;
  const FirstIndex = LastIndex - itemsPerPage;

  const filteredProducts = product.filter((item) => 
    
    item.category.toLowerCase().includes(search.toLowerCase())
  

  );

  const currentItems = filteredProducts.slice(FirstIndex, LastIndex);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    storeCurrentPage(pageNumber);
  };

  const paginationButton = () => {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const pageNumber = [];
    for (let i = 1; i <= totalPages; i++) {
      pageNumber.push(i);
    }
    return (
      <div className="flex justify-center mt-5">
        <button
          disabled={currentPage === 1}
          onClick={() => {
            if (currentPage > 1) {
              paginate(currentPage - 1);
            }
          }}
          className="px-3 py-1 mx-1 border cursor-pointer rounded-2xl bg-black text-white disabled:opacity-50"
        >
          Previous
        </button>

        {pageNumber.map((number) => (
          <button
            key={number}
            className={`p-2 w-13 rounded-2xl ${currentPage === number ? "bg-blue-600 text-white" : "bg-white"
              }`}
            onClick={() => paginate(number)}
          >
            {number}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => {
            if (currentPage < totalPages) {
              paginate(currentPage + 1);
            }
          }}
          className="px-3 py-1 mx-1 border cursor-pointer rounded-2xl bg-black text-white disabled:opacity-50"
        >
          Next
        </button>
      </div>
    );
  };

  const storeCurrentPage = (page) => {
    localStorage.setItem("currentPageSimpleCrud", JSON.stringify(page));
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleCart = (event) => {
    event.preventDefault();
    console.log("Add to cart button clicked!");
    const button = event.target;

    if (button.textContent === "Add to cart") {
      button.textContent = "Remove from cart";
      button.classList.remove("bg-black");
      addToCart();
    } else {
      button.textContent = "Add to cart";
      button.classList.remove("bg-red-600");
      removeFromCart();
    }
  };

  return (
    <>
      <div className="w-full h-12 flex items-center justify-center mt-2 pl-10 border-2 border-b-black">
        <input
          type="text"
          placeholder="Search By Category...."
          className="p-2 pl-6 w-140 rounded border-2"
          value={search}
          onChange={handleSearch}
        />
        <button onClick={handleSearch} className="bg-black rounded text-white w-25 h-10">search</button>
      </div>

      <div>
        {loading ? (
          <div className="text-5xl text-red">Loading Data.....</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {currentItems.map((item) => (
              <Link to={`/product/${item.id}`} key={item.id}>
                <div className="rounded-lg shadow-lg m-6 overflow-hidden h-77">
                  <div className="p-4 text-center">
                    <img
                      className="w-full h-44 object-contain mb-4"
                      src={item.image}
                      alt={item.title}
                    />
                    <h2 className="text-xl font-semibold">{item.category}</h2>
                    <h2 className="text-xl font-semibold">
                      <div className="flex justify-center">
                        <IndianRupee />
                        <p>{item.price}</p>
                      </div>
                    </h2>
                    <button
                      type="button"
                      onClick={handleCart}
                      className="rounded-2xl bg-red-500 text-white w-38 p-1.5 cursor-pointer"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
        {paginationButton()}
      </div>
    </>
  );
};

export default Productlist;
