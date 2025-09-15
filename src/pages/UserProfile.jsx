import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from 'react-router'

const UserProfile = () => {
   let [user, setUser] = useState({})
   
   useEffect(() => {
      async function getData() {
         let data = await axios.get('https://dummyjson.com/auth/me', {
            headers: {
               Authorization: `Bearer ${localStorage.getItem("token")}`
            }
         })
         console.log(data);
         setUser(data.data)
      }
      getData()
   }, [])

   return (
      <>
         <div className="container py-5">
            <div className="row justify-content-center">
               <div className="col-md-6 col-lg-5">
                  <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                     <div className="bg-gradient bg-primary text-white text-center py-4">
                        <i className="bi bi-person-circle display-1"></i>
                        <h3 className="mt-2 mb-0">User Profile</h3>
                     </div>
                     <div className="position-relative">
                        <img 
                           src="https://img.freepik.com/free-photo/cheerful-indian-businessman-smiling-closeup-portrait-jobs-career-campaign_53876-129416.jpg?semt=ais_hybrid&w=740&q=80" 
                           className="card-img-top" 
                           alt="Profile Picture"
                           height="250"
                        />
                        <div className="position-absolute top-0 end-0 p-3">
                           <span className="badge bg-success rounded-pill">Active</span>
                        </div>
                     </div>
                     <div className="card-body p-4">
                        <div className="row g-3 mb-4">
                           <div className="col-12">
                              <div className="d-flex align-items-center p-3 bg-light rounded-3">
                                 <i className="bi bi-person-fill text-primary me-3 fs-4"></i>
                                 <div>
                                    <small className="text-muted d-block">Full Name</small>
                                    <h6 className="mb-0 fw-bold">{user.firstName || 'Loading...'}</h6>
                                 </div>
                              </div>
                           </div>
                           <div className="col-12">
                              <div className="d-flex align-items-center p-3 bg-light rounded-3">
                                 <i className="bi bi-envelope-fill text-success me-3 fs-4"></i>
                                 <div>
                                    <small className="text-muted d-block">Email Address</small>
                                    <h6 className="mb-0 fw-bold">{user.email || 'Loading...'}</h6>
                                 </div>
                              </div>
                           </div>
                        </div>
                        <div className="d-grid gap-2">
                           <Link to="/" className="btn btn-primary btn-lg rounded-pill">
                              <i className="bi bi-house-fill me-2"></i>
                              Return to Home
                           </Link>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </>
   )
}

export default UserProfile;
