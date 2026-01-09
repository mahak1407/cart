import { useEffect, useState } from "react";
import { IndianRupee } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import Api from "../Api";
import { LayoutGrid, List } from "lucide-react"

const Productlist = () => {
  const [product, setProduct] = useState([]);
  const { addToCart, removeFromCart } = useCart();
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [search, setSearch] = useState("");
  const [filterSkill, setFilterSkill] = useState("");
  const [view, setview] = useState("list")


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


  const filteredProducts = product
    .filter((item) =>
      item.category.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (filterSkill === "asc") return a.price - b.price;
      if (filterSkill === "desc") return b.price - a.price;
      return 0;
    });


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
      <div className="flex justify-center mt-4">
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
      button.classList.remove("bg-green");
      addToCart();
    } else {
      button.textContent = "Add to cart";
      button.classList.remove("bg-blue");
      removeFromCart();
    }
  };

  return (
    <>
      <div className="w-full h-12 flex gap-10 items-center justify-center mt-6 pl-10 ">
        <button onClick={() => setview("card")} className="bg-blue-900 text-white cursor-pointer rounded p-1 w-30"><LayoutGrid /> </button>
        <button onClick={() => setview("list")} className="bg-green-900 text-white cursor-pointer rounded p-1 w-30"><List /> </button>
        <input
          type="text"
          placeholder="Search By Category...."
          className="p-2 pl-6 w-140 rounded-2xl border-2"
          value={search}
          onChange={handleSearch}
        />


        <select
          value={filterSkill}
          onChange={(e) => setFilterSkill(e.target.value)}
          className="px-3 py-2 border-2 rounded-lg"
        >
          <option value="">None</option>
          <option value="asc">Price: Low to High</option>
          <option value="desc">Price: High to Low</option>
        </select>


      </div>


      <div>
        {loading ? (
          <div className="text-5xl text-red">Loading Data.....</div>
        ) :
          view === "list" ? (
            <div className="flex flex-col  mt-8">
              {currentItems.map((item) => (
                <div key={item.id} className="p-4 flex gap-10">
                  <img
                    className="w-50 h-50 object-contain"
                    src={item.image}
                    alt={item.title}
                  />
                  <div className="flex flex-col gap-3">
                    <h2 className="text-xl">{item.category}</h2>
                    <div className="flex items-center text-xl">
                      <IndianRupee />
                      {item.price}
                    </div>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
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


