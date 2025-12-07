import React, { useState } from 'react'
import "./App.css"
import { Link } from "react-router-dom";

const App = () => {

  const [open, setOpen] = useState(false);

  return ( 
    <div>
      <header>
        <div className="container">
          <nav>
            <img src="" alt=""/>

            <ul>
              <li>
                <Link to="/app">Home</Link>
              </li>

              <li>
                <Link to="/about">About</Link>
              </li>

              <li>
                <Link to="/shop">Shop</Link>
              </li>
            </ul>

            <button onClick={() => setOpen(true)}>
              Sign Up
            </button>

          </nav>
        </div>
      </header>

      <section>
  <div className="container">
    <div className="section-wrapper">
      <div className="main-img">
        <img src="./public/about.jpg" alt="" />
      </div>
        <div className="section-title">
          <h2 className='h11'>Everything  <br />your pet need</h2>
          <p>Bu web.siteda siz uy hayvoningizni tanlasangiz <br /> bo'ladi, va asrab ehson qilish  <br />funksiyalariham bor</p>
     <div className="btns">
  
          <button class="btn btn-primary">shop</button>
         <button class="btn btn-secondary">category</button>
     </div>
        </div>
    </div>
  </div>
</section>




      {open && (
        <div className="modal-overlay">
          <div className="modal-box">

            <h2>Sign Up</h2>

            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />

            <button>Create Account</button>

            <button onClick={() => setOpen(false)}>
              Close
            </button>

          </div>
        </div>
      )}
    </div>
  )
}

export default App
