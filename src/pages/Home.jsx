import axios from "axios";
import React, { useEffect, useState } from "react";
import Card from '../components/Card';
import { useNavigate } from "react-router";

const Home = () => {
   let [products, setProducts] = useState([])
   let [search, setSearch] = useState("")
   let [category, setCategory] = useState("all")
   let navigate = useNavigate()

   useEffect(() => {
      async function getData() {
         let { data } = await axios.get("http://localhost:3000/products")
         setProducts(() => data)
      }
      getData()
   }, [])

   const handleChange = (e) => {
      setSearch(e.target.value)
   }

   const handleChange1 = (e) => {
      setCategory(e.target.value)
   }

   const filtered = products.filter(product => {
      if (search === "") {
         return category === "all" ? true : product.category.includes(category)
      } else {
         return product.name.includes(search)
      }
   })

   return (
      <>
         <div className="bg-light py-5">
            <div className="container">
               <div className="row">
                  <div className="col-12">
                     <div className="text-center mb-5">
                        <h1 className="display-3 fw-bold text-primary mb-3">Product Store</h1>
                        <div className="bg-primary mx-auto rounded-pill mb-4" style={{ width: '100px', height: '4px' }}></div>
                        <p className="lead text-muted">Discover amazing products at great prices</p>
                     </div>
                  </div>
               </div>

               <div className="row mb-5">
                  <div className="col-12">
                     <div className="card border-0 shadow-sm rounded-4 p-4">
                        <div className="row g-3 align-items-end">
                           <div className="col-md-5">
                              <label className="form-label fw-semibold text-dark">
                                 <i className="bi bi-search me-2 text-primary"></i>
                                 Search Products
                              </label>
                              <input 
                                 type="text" 
                                 value={search} 
                                 onChange={handleChange}
                                 placeholder="Search for products..." 
                                 className="form-control form-control-lg rounded-pill border-2"
                              />
                           </div>

                           <div className="col-md-4">
                              <label className="form-label fw-semibold text-dark">
                                 <i className="bi bi-funnel me-2 text-success"></i>
                                 Filter by Category
                              </label>
                              <select 
                                 value={category} 
                                 onChange={handleChange1}
                                 className="form-select form-select-lg rounded-pill border-2"
                              >
                                 <option value="all">All Categories</option>
                                 <option value="Sports">Sports</option>
                                 <option value="Accessories">Accessories</option>
                                 <option value="Electronics">Electronics</option>
                                 <option value="Furniture">Furniture</option>
                                 <option value="Fashion">Fashion</option>
                              </select>
                           </div>

                           <div className="col-md-3">
                              <div className="d-grid">
                                 <button 
                                    onClick={() => navigate("/products/new")} 
                                    className="btn btn-success btn-lg rounded-pill fw-semibold"
                                 >
                                    <i className="bi bi-plus-circle me-2"></i>
                                    Add Product
                                 </button>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="row">
                  <div className="col-12">
                     <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
                        {filtered.map(p => (
                           <Card key={p.id} product={p}>
                              <div className="d-grid mt-3">
                                 <button 
                                    onClick={() => navigate(`/products/${p.id}`)} 
                                    className="btn btn-primary rounded-pill fw-semibold"
                                 >
                                    <i className="bi bi-eye me-2"></i>
                                    Show Details
                                 </button>
                              </div>
                           </Card>
                        ))}
                     </div>

                     {filtered.length === 0 && (
                        <div className="text-center py-5">
                           <div className="mb-4">
                              <i className="bi bi-search display-1 text-muted"></i>
                           </div>
                           <h3 className="text-muted">No products found</h3>
                           <p className="text-muted">Try adjusting your search or filter criteria</p>
                        </div>
                     )}
                  </div>
               </div>
            </div>
         </div>
      </>
   )
}

export default Home;