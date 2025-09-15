import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import Card from '../components/Card';
import axios from "axios";
import Model from '../components/Model';
import { toast } from "react-toastify";

const ProductDetails = () => {
   let { id } = useParams()
   let [product, setProduct] = useState({})
   let navigate = useNavigate()

   useEffect(() => {
      async function getData() {
         let { data } = await axios.get("http://localhost:3000/products/" + id)
         setProduct(() => data)
      }
      getData()
   }, [id])

   const handleDelete = async () => {
      await axios.delete("http://localhost:3000/products/" + id)
      toast.success("Product deleted successfully")
      setTimeout(() => {
         navigate("/")
      }, 20)
   }

   return (
      <>
         <div className="container py-5">
            <div className="row">
               <div className="col-12">
                  <div className="text-center mb-5">
                     <h1 className="display-4 fw-bold text-primary mb-3">Product Details</h1>
                     <div className="bg-primary mx-auto rounded-pill mb-4" style={{ width: '100px', height: '4px' }}></div>
                     <p className="lead text-muted">Explore detailed information about this product</p>
                  </div>
               </div>
            </div>
            
            <div className="row justify-content-center">
               <div className="col-lg-8 col-xl-6">
                  {product && (
                     <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                        <div className="position-relative">
                           <img 
                              src={product.image} 
                              className="card-img-top" 
                              alt={product.name}
                              height="400"
                           />
                           <div className="position-absolute top-0 start-0 p-3">
                              <span className="badge bg-warning text-dark rounded-pill px-3 py-2">
                                 {product.category}
                              </span>
                           </div>
                           <div className="position-absolute top-0 end-0 p-3">
                              <span className="badge bg-success rounded-pill px-3 py-2 fs-6">
                                 ${product.price}
                              </span>
                           </div>
                        </div>
                        
                        <div className="card-body p-4">
                           <h2 className="card-title fw-bold text-dark mb-3">{product.name}</h2>
                           <p className="card-text text-muted mb-4 fs-5">{product.body}</p>
                           
                           <div className="d-grid gap-3">
                              <button 
                                 onClick={() => navigate('/')} 
                                 className="btn btn-outline-primary btn-lg rounded-pill"
                              >
                                 <i className="bi bi-arrow-left me-2"></i>
                                 Back to Products
                              </button>
                              
                              <div className="row g-2">
                                 <div className="col-6">
                                    <button 
                                       className="btn btn-warning w-100 btn-lg rounded-pill" 
                                       data-bs-toggle="modal" 
                                       data-bs-target="#exampleModal"
                                    >
                                       <i className="bi bi-pencil-fill me-2"></i>
                                       Edit
                                    </button>
                                 </div>
                                 <div className="col-6">
                                    <button 
                                       onClick={handleDelete} 
                                       className="btn btn-danger w-100 btn-lg rounded-pill"
                                    >
                                       <i className="bi bi-trash-fill me-2"></i>
                                       Delete
                                    </button>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  )}
               </div>
            </div>
            <Model />
         </div>
      </>
   )
}

export default ProductDetails;
