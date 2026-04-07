import { useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);

  return (
    <>
      <div className="page-wrapper">
        <div className="container">
          {isLogin ? (
            <div className="box">
              <h2>Welcome Back</h2>

              <form>
                <div className="input-box">
                  <i className="fas fa-envelope"></i>
                  <input
                    type="email"
                    placeholder="Enter your email"
                  />
                </div>

                <div className="input-box">
                  <i className="fas fa-lock"></i>
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    placeholder="Enter your password"
                  />

                  <i
                    className={`fas ${
                      showLoginPassword
                        ? "fa-eye-slash"
                        : "fa-eye"
                    } eye-icon`}
                    onClick={() =>
                      setShowLoginPassword(!showLoginPassword)
                    }
                  ></i>
                </div>

                <div className="remember-forgot">
                  <label>
                    <input type="checkbox" /> Remember Me
                  </label>

                  <a
                    href="#"
                    style={{ color: "#1e3c72" }}
                  >
                    Forgot Password?
                  </a>
                </div>

                <button type="submit" className="btn">
                  Login
                </button>
              </form>

              <p
                className="toggle-link"
                onClick={() => setIsLogin(false)}
              >
                Don't have an account? Register
              </p>
            </div>
          ) : (
            <div className="box">
              <h2>Create Account</h2>

              <form>
                <div className="input-box">
                  <i className="fas fa-user"></i>
                  <input
                    type="text"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="input-box">
                  <i className="fas fa-envelope"></i>
                  <input
                    type="email"
                    placeholder="Enter your email"
                  />
                </div>

                <div className="input-box">
                  <i className="fas fa-lock"></i>
                  <input
                    type={
                      showRegisterPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Enter your password"
                  />

                  <i
                    className={`fas ${
                      showRegisterPassword
                        ? "fa-eye-slash"
                        : "fa-eye"
                    } eye-icon`}
                    onClick={() =>
                      setShowRegisterPassword(
                        !showRegisterPassword
                      )
                    }
                  ></i>
                </div>

                <button type="submit" className="btn">
                  Register
                </button>
              </form>

              <p
                className="toggle-link"
                onClick={() => setIsLogin(true)}
              >
                Already have an account? Login
              </p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .page-wrapper {
          margin: 0;
          font-family: Arial, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background: linear-gradient(
            135deg,
            #ffffff,
            #87ceeb
          );
        }

        .container {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          max-width: 400px;
        }

        .box {
          background: rgba(255, 255, 255, 0.9);
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0px 4px 15px
            rgba(0, 0, 0, 0.2);
          text-align: center;
          backdrop-filter: blur(10px);
          width: 100%;
        }

        h2 {
          color: #1e3c72;
          font-size: 26px;
          margin-bottom: 20px;
          animation: colorFlow 3s infinite alternate;
        }

        @keyframes colorFlow {
          0% {
            color: #1e3c72;
          }
          50% {
            color: #4682b4;
          }
          100% {
            color: #2a5298;
          }
        }

        .input-box {
          position: relative;
          margin: 15px 0;
          width: 100%;
        }

        .input-box input {
          width: calc(100% - 40px);
          padding: 12px 12px 12px 40px;
          border: 1px solid #1e3c72;
          border-radius: 5px;
          outline: none;
          font-size: 16px;
          background: #ffffff;
        }

        .input-box i {
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          color: #1e3c72;
        }

        .eye-icon {
          right: 10px !important;
          left: auto !important;
          cursor: pointer;
        }

        .remember-forgot {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 14px;
          color: #1e3c72;
          margin-bottom: 20px;
        }

        .remember-forgot label {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .btn {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          background: #4682b4;
          color: white;
          cursor: pointer;
          transition: 0.3s;
        }

        .btn:hover {
          background: #2a5298;
        }

        .toggle-link {
          margin-top: 15px;
          color: #1e3c72;
          cursor: pointer;
        }
      `}</style>
    </>
  );
}