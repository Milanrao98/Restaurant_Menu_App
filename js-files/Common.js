const nav = document.createElement("nav");
nav.classList.add("navbar");
debugger;
let isLogin = false;
let loginDetails = { name: "" };

try {
  isLogin = JSON.parse(sessionStorage.getItem("LoginStatus") || false);
} catch {}
try {
  loginDetails = JSON.parse(sessionStorage.getItem("loginDetails") || {});
} catch {}

nav.innerHTML = `<div class="nav-left">
      <a href="./index.html"><img src="./Resources/logo.png" alt="Logo"></a>
    </div>
    <div class="nav-right">
        <ul class="nav-menu Underline-Effect">
          <li><a href="./index.html">Home</a></li>
            <li><a href="./menu.html">Our Menu</a></li>
            <li><a href="#">Know us More</a></li>
            <li><a href="./orders.html">Your Orders</a></li>
            <li><a href="./cart.html">Cart</a></li>
        </ul>
        ${
          isLogin
            ? `<p> ${loginDetails.name}</p>`
            : '<a href="./signup.html"><button id="login-button">Login/SignUp</button></a>'
        }

    </div>`;

const footer = document.createElement("footer");
footer.innerHTML = `<div class="footer-main">
            <div class="footer-logo">
                <img src="./Resources/logo.png" alt="Logo">
            </div>
            <div class="links">
                <p class="footer-heading">Quick links</p>
                <p>Our Menu</p>
                <p>Our offers</p>
                <p>Know what we have achieved</p>
            </div>
            <div>
                <p class="footer-heading">Wanna Get Updated with Our <br/>Exciting Offers?</p>
                <p>Follow us</p>
                <div class="Social-links">
                    <a href="">Instagram</a> 
                    <span> | </span> 
                    <a href="">Facebook</a> 
                    <span> | </span> 
                    <a href="">Twitter</a> 
                </div>
                <hr>
                <div class="Subscribe">
                    <input type="text" placeholder="Subscribe for daily exciting offers">
                    <button>Subscribe</button>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <hr>
            <p >Terms and condition | Privacy policy | All rights reserved</p>
        </div>`;

document.body.insertBefore(nav, document.body.firstChild);
const scripts = document.getElementsByTagName("script");

if (scripts.length > 0) {
  const lastScript = scripts[scripts.length - 1];
  document.body.insertBefore(footer, lastScript);
} else {
  document.body.lastChild(footer);
}
