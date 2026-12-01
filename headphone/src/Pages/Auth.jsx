import { useState } from 'react'
import './Auth.css'

function Auth({ onClose }) {
  const [isLogin, setIsLogin] = useState(true)

  return (
   <div className="auth-page" onClick={onClose}>

      <h1 className="auth-logo">SOUNDSTORE</h1>

     <div className="auth-box" onClick={(e) => e.stopPropagation()}>
        <button className="auth-close" onClick={onClose}>
  ×
</button>

        <h2>{isLogin ? 'Login' : 'Register'}</h2>

        <p className="auth-warning">
          * Never Share your password with others
        </p>

        {!isLogin && (
          <input type="text" placeholder="Enter Name" />
        )}

        <input type="email" placeholder="Enter Email" />

        <input type="password" placeholder="Enter Password" />

        {isLogin && (
          <p className="forgot-password">
            Forgot password?
          </p>
        )}

        <button className={`auth-submit ${isLogin ? 'login-btn' : 'register-btn'}`}>
  {isLogin ? 'Login' : 'Register'}
</button>

        {isLogin && (
          <>
            <p className="auth-or">──────── or ────────</p>

            <button className="google-btn">
              Google Authentication
            </button>
          </>
        )}

        <p className="auth-switch">
          {isLogin ? 'New User?' : 'Existing User?'}

          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? ' Register' : ' Login'}
          </span>
        </p>

      </div>
    </div>
  )
}

export default Auth