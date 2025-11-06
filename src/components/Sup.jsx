import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/b1.jpg';
import img2 from '../assets/images/b2.jpg';
import img3 from '../assets/images/b3.jpg';

function Sup() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


const SHOP_NAME = "compx"; // your shop name

// Sample posts — edit as needed
const SAMPLE_POSTS = [
  {
    id: "post-1",
    title: "How to Choose the Right Gaming PC in 2025",
    excerpt: "A quick guide to GPUs, CPUs, and what matters for gaming performance.",
    author: "A. Kumar",
    date: "2025-05-12",
    img: img1,
    content:
      "Choosing the right gaming PC requires balancing budget, performance, and future-proofing. In this article we break down the best options for 1080p, 1440p and 4K gaming, explain CPU/GPU pairings, and suggest upgrade paths.",
  },
  {
    id: "post-2",
    title: "5 Signs Your Laptop Needs a Repair",
    excerpt: "Battery draining fast? Strange noises? Here’s what to check before buying a new laptop.",
    author: "S. Patel",
    date: "2025-03-29",
    img: img2,
    content:
      "Many laptop problems are fixable — often at a fraction of the cost of a new machine. We walk through diagnostics, common fixes, and when replacement is the smarter move.",
  },
  {
    id: "post-3",
    title: "Building a Budget PC: Parts That Matter",
    excerpt: "You don’t need to overspend — here are parts that give the most value for money.",
    author: "compx Team",
    date: "2025-01-10",
    img: img3,
    content:
      "A budget PC can still be very capable. This guide covers where to invest (CPU/GPU) and where to save (case, storage), plus recommended parts for different budgets.",
  },
];

  useEffect(() => {
    // ensure Bootstrap is available (if your app already includes it, this is harmless)
    const idCss = "bootstrap-css-cdn-blog";
    if (!document.getElementById(idCss)) {
      const link = document.createElement("link");
      link.id = idCss;
      link.rel = "stylesheet";
      link.href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css";
      document.head.appendChild(link);
    }
  }, []);

  const [posts] = useState(SAMPLE_POSTS);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(query.toLowerCase())
  );

  function openPost(p) {
    setSelected(p);
    const modalEl = document.getElementById("blogPostModal");
    if (modalEl && window.bootstrap) {
      const modal = new window.bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  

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

  
    


    <div className="py-5">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold text-light">{SHOP_NAME} Blog</h2>
            <p className="text-light mb-0">Tips, guides and news from our tech shop.</p>
          </div>
          <div style={{ maxWidth: 320 }}>
            <input
              className="form-control"
              placeholder="Search posts..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="row g-4">
          {filtered.map((post) => (
            <div className="col-12 col-md-6 col-lg-4" key={post.id}>
              <div className="card h-100 shadow-sm">
                <img src={post.img} className="card-img-top" alt={post.title} />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{post.title}</h5>
                  <p className="card-text text-muted">{post.excerpt}</p>
                  <div className="mt-auto d-flex justify-content-between align-items-center">
                    <small className="text-muted">{post.date} • {post.author}</small>
                    <button className="btn btn-sm btn-primary" onClick={() => openPost(post)}>Read</button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="col-12">
              <div className="p-4 bg-white rounded shadow-sm text-center">
                <p className="mb-0 text-muted">No posts match your search.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal for post detail */}
      <div className="modal fade" id="blogPostModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{selected?.title}</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              {selected && (
                <div>
                  <img src={selected.img} alt={selected.title} className="img-fluid rounded mb-3" />
                  <p className="text-muted">{selected.date} • {selected.author}</p>
                  <p>{selected.content}</p>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline-secondary" data-bs-dismiss="modal">Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  

     <div className="container py-5 text-light">
<div className="text-center mb-4">
<h2 className="fw-bold">Help & Support</h2>
<p className="text-light">We are here to assist you with any questions or issues.</p>
</div>


<div className="row g-4">
<div className="col-md-6">
<div className="p-4 border rounded shadow-sm h-100">
<h5 className="fw-bold mb-3 text-light">Customer Support</h5>
<p className='text-light'>If you need help with a product, repair, or service, contact our support team.</p>
<ul className="list-unstyled text-light mb-0">
<li><strong>Email:</strong> support@compx.com</li>
<li><strong>Phone:</strong> +91 9442482810</li>
<li><strong>Working Hours:</strong> 9:00 AM - 8:00 PM</li>
</ul>
</div>
</div>


<div className="col-md-6">
<div className="p-4 border rounded shadow-sm h-100">
<h5 className="fw-bold mb-3 text-light">FAQ (Frequently Asked Questions)</h5>
<details className="mb-2">
<summary className="fw-semibold text-light">Do you offer home delivery?</summary>
<p className="mt-2 text-light">Yes, we provide delivery services depending on location.</p>
</details>
<details className="mb-2">
<summary className="fw-semibold text-light">Do you repair old laptops?</summary>
<p className="mt-2 text-light">Yes, we repair laptops of most brands and models.</p>
</details>
<details>
<summary className="fw-semibold text-light">Can I return or exchange a product?</summary>
<p className="mt-2 text-light">Returns are accepted within 7 days if the product is in original condition.</p>
</details>
</div>
</div>
</div>


<div className="text-center mt-5">
<p className="text-light mb-1">Still need help?</p>
<a href="mailto:support@compx.com" className="btn btn-primary px-4">Contact Support</a>
</div>
</div>
  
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
  
  export default Sup;
  