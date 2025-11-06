import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import img1 from '../assets/images/m1.jpg';
import img2 from '../assets/images/m2.jpg';
import img3 from '../assets/images/m3.jpg';
import img4 from '../assets/images/m4.jpg';
import bimage from '../assets/images/b4.jpg';
import bimage1 from '../assets/images/b5.jpg';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



  

  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'ivory' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        COMPX
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-black d-flex align-items-center">Our Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-black d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-black d-flex align-items-center">Get in Touch</Link>
        </li>
      
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-black d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-black d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        <li className="nav-item mx-2 py-2">
          <a href="tel:+919488746528" className="btn btn-success">
            📞 Call Us: +91 9488746528
          </a>
        </li>

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

    {/* Hero Carousel with Only Images */}
      <div id="heroCarousel" className="carousel slide" data-bs-interval="false">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"></button>
                    <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="3"></button>
       

        </div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={img1} className="d-block w-100" alt="Slide 1"/>
          </div>

          <div className="carousel-item">
                        <img src={img2} className="d-block w-100" alt="Slide 1"/>

          </div>
 <div className="carousel-item">
                        <img src={img3} className="d-block w-100" alt="Slide 1"/>

          </div> <div className="carousel-item">
                        <img src={img4} className="d-block w-100" alt="Slide 1"/>

          </div> 
          
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

    
    
   

      {/* Services */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4 text-light">Our Services</h2>
          <div className="row g-4">
            {[{
              title: "Laptop & PC Sales",
              text: "Latest laptops, desktops, and custom PC builds."
            },{
              title: "Repairs & Upgrades",
              text: "Fast and reliable repair services for all major brands."
            },{
              title: "Accessories & Parts",
              text: "Keyboards, storage, RAM, mice, GPUs and more."
            }].map((item,i)=>(
              <div className="col-md-4" key={i}>
                <div className="p-4 border rounded shadow-sm h-100">
                  <h5 className="fw-bold text-light">{item.title}</h5>
                  <p className="text-light">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5  border-top border-bottom">
        <div className="container text-center">
          <h2 className="fw-bold mb-4 text-light">Why Choose Compx</h2>
          <div className="row g-4">
            {["Genuine Products", "Experienced Technicians", "Affordable Prices", "Fast Service", "Customer Support", "Warranty Assurance"].map((point,i)=>(
              <div className="col-6 col-md-4 text-light" key={i}>
                <div className="p-3 border rounded h-100 text-light">{point}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4 text-light">Customer Reviews</h2>
          <div className="row g-4">
            {[{
              name:"Ramesh Kumar",
              review:"Excellent service and best pricing!"
            },{
              name:"Aditi Sharma",
              review:"My laptop was repaired quickly and works perfectly."
            },{
              name:"Sahil Verma",
              review:"Highly recommended for custom PC builds."
            }].map((r,i)=>(
              <div className="col-md-4" key={i}>
                <div className="p-4 border rounded shadow-sm h-100">
                  <p className="text-light">"{r.review}"</p>
                  <h6 className="fw-bold  text-light mt-3">- {r.name}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
<div className="container mt-5 mb-5">
<img src={bimage1} alt="computershop" className='img-fluid'/>
</div>
      {/* Brands */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4 text-light">Brands We Deal In</h2>
          <p className="text-light">HP · Dell · Lenovo · Acer · Asus · MSI · Apple</p>
        </div>
      </section>

     

      {/* Team Section */}
      <section className="py-5 border-top">
        <div className="container text-center">
          <h2 className="fw-bold mb-4 text-light">Meet Our Technicians</h2>
          <div className="row g-4">
            {["Amit (Repair Expert)", "Suresh (PC Build Specialist)", "Deepak (Diagnostics & Testing)",].map((t,i)=>(
              <div className="col-md-4" key={i}>
                <div className="p-4 border rounded shadow-sm h-100 text-light">{t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store Location */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="fw-bold mb-3 text-light">Visit Our Store</h2>
          <p className="text-light">123 Tech Street, Your City</p>
          <iframe
            title="map"
            width="100%"
            height="300"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src="https://maps.google.com/maps?q=New%20Delhi&t=&z=13&ie=UTF8&iwloc=&output=embed"
          ></iframe>
        </div>
      </section>
    
<div className="container mt-5 mb-5">
<img src={bimage} alt="computershop" className='img-fluid'/>
</div>


  <section className="py-5 text-center text-light">
<div className="container">
<h3 className="fw-bold text-light">Need Help Choosing?</h3>
<p className="text-light">Our team is ready to guide you.</p>
<Link to="/contact" className="btn btn-success px-4">Contact Us</Link>
</div>
</section>
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               COMPX
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
              <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
              <li><a href="#" >Quality Check</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p> COMPX &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Home;
  