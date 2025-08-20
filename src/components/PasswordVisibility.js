import React, {useState} from 'react'

const PasswordVisibility = () => {
    const [show, setShow]=useState(false)
  return (
    <div>
        <input type={show ? 'text':'password'} placeholder='Enter Password'></input>
        <button onClick={() => setShow(!show)}>{show ? "Hide":"Show"}</button>
    </div>
  )
}

export default PasswordVisibility

/*
Registration form
element- Name, Email, Password, Gender, Skills(Checkbox), Country(dropdown)

Get the user Input and dsplay the DOM elements

apply External css for the form

*/