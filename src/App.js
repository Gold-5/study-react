import React from "react";

const App = () => {
  return (
    <div>
      <header>
        <div className="md:container md:mx-auto container">
          <nav className="nav">
            <div className="name-halal">
              <a>
                <img
                  className="halal-logo"
                  src="/img/halal-logo.png"
                  alt="halal-logo"
                />
              </a>
              <a href="web.html">
                <p className="name ">SAIDOFF</p>
              </a>
            </div>
            <ul>
              <li>
                <a className="o" href="#">
                  Корзина
                </a>
              </li>
              <li>
                <a className="onas" href="tel:+79896556092">
                  О нас
                </a>
              </li>
              <li>
                <a href="registr.html" target="_blank" rel="noreferrer">
                  Войти
                </a>
              </li>
            </ul>
          </nav>
          <main>
            <div className="welcom">
              <div className="wel">
                <h1>Добро пожаловать</h1>
                <h2 className="myrest">в наш ресторан</h2>
              </div>
              <a href="#" className="btn">
                Меню
              </a>
            </div>
            <img className="namerest" src="/img/namerest.png" alt="namerest" />
          </main>
        </div>
      </header>
      <footer>
        <div className="footer">
          <div className="container">
            <div className="top">
              <ul className="nav1">
                <li>
                  <a href="#" className="sa">
                    Saidoff
                  </a>
                </li>
              </ul>
              <div className="inst">
                <ul>
                  <li className="da">
                    <a href="">
                      <img src="/img/facebook.png" alt="facebook" />
                    </a>
                  </li>
                  <li className="da">
                    <a href="">
                      <img src="/img/twitter.png" alt="twitter" />
                    </a>
                  </li>
                  <li className="da">
                    <a href="">
                      <img src="/img/instagram.png" alt="instagram" />
                    </a>
                  </li>
                  <li>
                    <a href="https://www.youtube.com/" target="_blank">
                      <img src="/img/youtube.png" alt="youtube" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
