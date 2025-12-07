import React, { useState } from 'react'
import "./App.css"
import { Link } from "react-router-dom";

const Shop = () => {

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

            {/* Sign Up Button */}
            <button onClick={() => setOpen(true)}>
              Sign up
            </button>

          </nav>
        </div>
      </header>

      <main>  
        

        <div className="container">

          <h1>Dogs</h1>
          <div className="father-box">
        
            <div className="cards">
              <div className="img">
                <img src="./public/img1.jpg" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

            <div className="cards">
              <div className="img">
                <img src="./public/img2.jpg" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

            <div className="cards">
              <div className="img">
                <img src="./public/img3.jpg" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

            <div className="cards">
              <div className="img">
                <img src="./public/img4.jpg" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

            <div className="cards">
              <div className="img">
                <img src="./public/img5.jpg" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

            <div className="cards">
              <div className="img">
                <img src="./public/img6.jpg" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

            <div className="cards">
              <div className="img">
                <img src="./public/img7.jpg" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

            <div className="cards">
              <div className="img">
                <img src="./public/img8.jpg" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

          </div>

          <h1>Cats</h1>
          <div className="father-box">
        
            <div className="cards">
              <div className="img">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUkfhPYftlUZIJWrKFo6hyc2e5TwZFhphHJQ&s" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

            <div className="cards">
              <div className="img">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpFb9q4YTo6wXrUBm1qz7c3jfc47rclFLEVQ&s" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

            <div className="cards">
              <div className="img">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX4EbLlkmCJhmk4LI_PxiTc7OrHEkFE_wjeA&s" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

            <div className="cards">
              <div className="img">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/74/A-Cat.jpg" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

            <div className="cards">
              <div className="img">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCC38kJHL7PuSL6kfO2J7lybd1KNPq2lUscg&s" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

            <div className="cards">
              <div className="img">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6SarxBWqyrBWI_dWQQMUAoFzwLt8Y1uoC6A&s" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

            <div className="cards">
              <div className="img">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl3GPtE-cUcwF8cEk5pohVVMrjl86d04BoEg&s" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

            <div className="cards">
              <div className="img">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuGiPPHAGBE2Rv9aF0Oyj_dL_uDlPQ_FmIUg&s" alt="" />
              </div> 
              <div className="t-info">
                <span className='span'>Petni sotib olish</span>
              </div> 
            </div>

          </div>
        </div>
      </main>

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

export default Shop
