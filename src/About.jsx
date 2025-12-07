import React, { useState } from 'react'
import "./App.css"
import { Link } from "react-router-dom";

const About = () => {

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
                <a href="">About</a>
              </li>

              <li>
                <Link to="/shop">Shop</Link>
              </li>       
            </ul>

            {/* Sign Up Button */}
            <button onClick={() => setOpen(true)}>
              Sign up
            </button>

          </nav>
        </div>
      </header>

      <section>
        <div className="container">
          <section className="about">
  <div className="container about-inner">

    <div className="about-text">
      <h1>About Tashkent Pet</h1>
      <p>
        Tashkent Pet – bu hayvonlarni yaxshi ko‘radiganlar uchun yaratilgan 
        platforma. Bizning maqsadimiz – itlar va mushuklar uchun eng sifatli, 
        ishonchli va mehr bilan tanlangan uy hayvonlarini topishga yordam berish.
      </p>

      <p>
        Biz bilan siz nafaqat yangi do‘st topasiz, balki unga kerakli parvarish, 
        oziqa va maslahatlarni ham olasiz. Tashkent Pet — mehr va ishonch uyi!
      </p>

      <button className="learn-btn">Learn More</button>
    </div>

    <div className="about-img">
      <img src="./public/about.jpg" alt="pets" />
    </div>

  </div>
</section>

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

export default About
