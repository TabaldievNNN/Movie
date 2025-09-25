import React from 'react'
const SignIn = () => {
  return (
    <div className='cont'>
      <div className="block">
        <h3 className='login'>LOGIN</h3>
        <p className='emailp'>Email</p>
        <input className='emailinp' type="text" />
        <p className='passwordp'>Password</p>
        <input className='passwordinp' type="placeholder"  />
        <div className="conti">
        <input className='rememberinp' type="checkbox"/> Remember me
        </div>
        <button className='logbtn'>Login</button>
      </div>
    </div>
  )
}

export default SignIn