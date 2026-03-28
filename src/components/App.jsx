import React, { useState } from 'react';
import spacecraftImg from '../assets/img/spacecraft.png';
import planet1Img from '../assets/img/planet-1.png';
import planet2Img from '../assets/img/planet-2.png';
import astronautImg from '../assets/img/astronaut.png';
import ufoImg from '../assets/img/ufo.png';

function App() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      <header className="header" id="header">
        <nav className="nav container">
          <a href="#" className="nav__logo">XCOMPANY</a>
          <div className={`nav__menu ${showMenu ? 'show-menu' : ''}`} id="nav-menu">
            <ul className="nav__list">
              <li><a href="#" className="nav__link" onClick={() => setShowMenu(false)}>HOME</a></li>
              <li><a href="#" className="nav__link" onClick={() => setShowMenu(false)}>ABOUT US</a></li>
              <li><a href="#" className="nav__link" onClick={() => setShowMenu(false)}>COMMUNITY</a></li>
              <li><a href="#" className="nav__link" onClick={() => setShowMenu(false)}>NEWS</a></li>
              <li><a href="#" className="nav__link" onClick={() => setShowMenu(false)}>CONTACT</a></li>
            </ul>
            <div className="nav__close" id="nav-close" onClick={() => setShowMenu(false)}>
              <i className="ri-close-large-line"></i>
            </div>
          </div>
          <div className="nav__toggle" id="nav-toggle" onClick={() => setShowMenu(true)}>
            <i className="ri-apps-2-line"></i>
          </div>
        </nav>
      </header>

      <main className="main">
        <section className="home">
          <div className="home__container container">
            <div className="home__data">
              <h3 className="home__subtitle">Unknown Zone</h3>
              <h1 className="home__title">ERROR 404</h1>
              <p className="home__description">
                We can't seem to find the page you're looking for,<br/>
                you need to come back to earth.
              </p>
              <a href="#" className="home__button">Return To Earth</a>
            </div>

            <div className="home__images">
              <div className="home__blob-1">
                <img src={spacecraftImg} alt="spacecraft" className="home__img-1" />
              </div>
              <div className="home__blob-2">
                <img src={planet2Img} alt="planet" className="home__img-2" />
              </div>
              <div className="home__blob-3">
                <img src={planet1Img} alt="planet" className="home__img-3" />
              </div>
              <div className="home__blob-4">
                <img src={astronautImg} alt="astronaut" className="home__img-4" />
              </div>
              <img src={ufoImg} alt="ufo" className="home__img-5" />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
