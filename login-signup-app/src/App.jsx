import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_s1a2h3i4",     // Your Service ID
        "template_xxxxxx",      // Your Template ID from EmailJS
        form.current,
        "UbLTa95tVmSs3Xbcr"    // Your Public Key
      )
      .then(
        (result) => {
          console.log(result.text);
          alert("Email sent successfully!");
        },
        (error) => {
          console.log(error.text);
          alert("Failed to send email. Try again!");
        }
      );
  };

  return (
    <div className="page">
      <div className={`card-container ${isLogin ? "login" : "signup"}`}>
        <div className="card">
          <h2>{isLogin ? "Login" : "Sign Up"}</h2>

          <form ref={form} onSubmit={sendEmail}>
            {!isLogin && (
              <div className="input-group">
                <i className="fa fa-user"></i>
                <input type="text" name="user_name" placeholder="Full Name" required />
              </div>
            )}

            <div className="input-group">
              <i className="fa fa-envelope"></i>
              <input type="email" name="user_email" placeholder="Email" required />
            </div>

            <div className="input-group">
              <i className="fa fa-lock"></i>
              <input type="password" name="user_password" placeholder="Password" required />
            </div>

            <button type="submit">
              {isLogin ? (
                <>
                  <i className="fa fa-right-to-bracket"></i> Login
                </>
              ) : (
                <>
                  <i className="fa fa-user-plus"></i> Sign Up
                </>
              )}
            </button>
          </form>

          <p className="toggle">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <span onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? " Sign Up" : " Login"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
