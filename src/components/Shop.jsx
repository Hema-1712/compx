import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from "react-bootstrap";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/p1.jpg';
import img2 from '../assets/images/p2.jpg';
import img3 from '../assets/images/p3.jpg';
import img4 from '../assets/images/p4.jpg';
import img5 from '../assets/images/p5.jpg';
import img6 from '../assets/images/p6.jpg';
import img7 from '../assets/images/p7.jpg';
import img8 from '../assets/images/p8.jpg';
import img9 from '../assets/images/p9.jpg';
import img10 from '../assets/images/p10.jpg';
import pic1 from '../assets/images/s1.jpg';
import pic2 from '../assets/images/s2.jpg';
import pic3 from '../assets/images/s3.jpg';
import pic4 from '../assets/images/s4.jpg';
import pic5 from '../assets/images/s5.jpg';
import pic6 from '../assets/images/s6.jpg';
import pic7 from '../assets/images/s7.jpg';
import pic8 from '../assets/images/s8.jpg';
import pic9 from '../assets/images/s9.jpg';
import pic10 from '../assets/images/s10.jpg';
import pic11 from '../assets/images/s11.jpg';
import pic12 from '../assets/images/s12.jpg';
import pic13 from '../assets/images/s13.jpg';
import pic14 from '../assets/images/s14.jpg';
import pic15 from '../assets/images/s15.jpg';

function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


const categories = [
  { name: "Processor / CPU", img: img1 },
  { name: "Motherboard", img: img2 },
  { name: "Memory / RAM", img: img3 },
  { name: "Graphics Cards", img: img4 },
  { name: "Power Supply Units", img: img5 },
  { name: "Fans & Cooling", img: img6 },
  { name: "Storage", img: img7 },
  { name: "PC Case / Chassis", img: img8 },
  { name: "Add-Ons", img: img9 },
  { name: "Gaming Laptop", img: img10 },
];
  const offers = [
  {
    title: "Gaming PC Combo",
    desc: "Get CPU + GPU + RAM bundle at a special discount.",
    price: "Save 25%",
  },
  {
    title: "SSD Flash Sale",
    desc: "Upgrade your storage with high-speed SSDs.",
    price: "From $29",
  },
  {
    title: "Cooling Solutions",
    desc: "High-performance cooling fans & liquid coolers.",
    price: "Save Up to 15%",
  },
];
const sampleProducts = [
  { id: 1, name: "Ant Esports Dragon Hill Gaming Mousepad", price: "$185", img: pic1 },
  { id: 2, name: "Ant Esports Gamerz Paradise Gaming Mousepad", price: "$199", img: pic2 },
  { id: 3, name: "Ant Esports GM320 RGB Gaming Mouse", price: "$329", img: pic3 },
  { id: 4, name: "Cosmic Byte Stratos Xenon Wireless Gamepad for PS4, iOS, PC and Android", price: "$89", img: pic4 },
  { id: 5, name: "Cyberwolf T5050 PenTab - Black", price: "$54", img: pic5 },
  { id: 6, name: "Cyberwolf Vision Alpha Wireless Controller with Screen - White", price: "$129", img: pic6 },
    { id: 6, name: "Microsoft Windows 11 Pro 64-bit OS English USB Stick", price: "$129", img: pic7 },
  { id: 6, name: "Ant ESports 9077 Ergonomic Gaming Chair - White-Purple", price: "$219", img: pic8 },
  { id: 6, name: "Cooler Master MasterHUB Creator Kit with Knob & Encoder Included", price: "$129", img: pic9 },
  { id: 6, name: "Elgato Cam Link 4k", price: "$219", img: pic10 },
  { id: 6, name: "Entry Level Mainstream Gaming PC - AMD", price: "$199", img: pic11 },
  { id: 6, name: "AMD Ryzen 5 9600X Processor with Radeon Graphics (6 Cores, 12 Threads, Max. Boost Clock Up To 5.4GHz, AM5 Socket and 38MB Cache)", price: "$229", img: pic12 },
  { id: 6, name: "ASRock X870 Riptide Wifi Motherboard", price: "$119", img: pic13},
  { id: 6, name: "Ant Esports Carbonflow 120mm Case Fan", price: "$99", img: pic14 },
  { id: 6, name: "Gigabyte AORUS 15 9KF-E3IN583SH i5-12500H RTX 4060 15.6Inch FHD 360Hz 8GB DDR5 512GB SSD Laptop", price: "$529", img: pic15 },

];

const tips = [
  {
    title: "Choose the Right CPU",
    desc: "Match your processor to your workload. Higher cores for multitasking, higher clock speed for gaming."
  },
  {
    title: "Use Dual Channel RAM",
    desc: "Two sticks of RAM work faster than one. Always prefer 2×8GB over 1×16GB."
  },
  {
    title: "Keep Your PC Clean",
    desc: "Dust buildup causes overheating. Clean fans and filters every 2–3 months."
  },
  {
    title: "Check GPU Compatibility",
    desc: "Ensure your power supply has enough wattage and the correct connectors before upgrading your graphics card."
  },
  {
    title: "Don't Cheap Out on Power Supply",
    desc: "A good PSU protects your entire system. Choose 80+ rated units for stable performance."
  },
  {
    title: "Apply Thermal Paste Correctly",
    desc: "A pea-sized amount is enough. Too much or too little can cause high temperatures."
  },
];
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

  
      {/* Hero Section */}
      <section className="bg-warning py-5 text-center border-bottom">
        <div className="container">
          <h1 className="fw-bold display-5">Welcome to Compx</h1>
          <p className="lead text-muted mt-2 mb-4">
            Your trusted source for computers, laptops, parts & professional repair services.
          </p>
          <a href="#products" className="btn btn-primary px-4">Explore Products</a>
        </div>
      </section>
    
    




    <section className="py-5 bg-white">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Shop by Category</h2>
        <div className="row g-4 justify-content-center">
          {categories.map((cat, index) => (
            <div className="col-6 col-md-3 col-lg-2" key={index}>
              <div className="p-3 border rounded shadow-sm h-100 category-card">
                <img src={cat.img} alt={cat.name} className="img-fluid mb-2" />
                <p className="fw-semibold text-muted small mb-0">{cat.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>




    <section className="py-5 bg-light">
      <Container>
        <h2 className="fw-bold text-center mb-4">Shop Products</h2>
        <Row className="g-4">
          {sampleProducts.map((product) => (
            <Col  md={4}  key={product.id}>
              <Card className="h-100 text-center shadow-sm">
                <Card.Img variant="top" src={product.img} />
                <Card.Body>
                  <Card.Title className="fs-6 fw-semibold">{product.name}</Card.Title>
                  <Card.Text className="fw-bold text-primary">{product.price}</Card.Text>
                  <Button variant="primary" size="sm">Add to Cart</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
 





    <section className="py-5 bg-warning">
      <Container>
        <h2 className="fw-bold text-center mb-4">Special Offers</h2>
        <Row className="g-4">
          {offers.map((offer, index) => (
            <Col md={4} key={index}>
              <Card className="h-100 shadow-sm text-center border-0 offer-card">
                <Card.Body>
                  <Card.Title className="fw-semibold">{offer.title}</Card.Title>
                  <Card.Text className="text-muted small">{offer.desc}</Card.Text>
                  <p className="fw-bold text-success">{offer.price}</p>
                  <Button variant="primary" size="sm">Shop Now</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>




    <section className="py-5 bg-light">
      <Container>
        <h2 className="fw-bold text-center mb-4">PC Tips & Advice</h2>
        <Row className="g-4">
          {tips.map((tip, index) => (
            <Col md={6} lg={4} key={index}>
              <Card className="h-100 shadow-sm border-0 tip-card">
                <Card.Body>
                  <Card.Title className="fw-semibold">{tip.title}</Card.Title>
                  <Card.Text className="text-muted small">{tip.desc}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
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
  
  export default Shop;
  