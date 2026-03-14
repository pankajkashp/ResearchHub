import { useState } from "react"
import API from "../api"

export default function Login(){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const register = async () => {

  try {

    await API.post("/auth/register", {
      email,
      password
    })

    alert("Registration successful. Now login.")

  } catch (err: any) {

    console.error(err?.response?.data)

    alert("Registration failed")

  }

}

const login = async () => {

  try {

    const res = await API.post("/auth/login", {
      email,
      password
    })

    if (res.data && res.data.token) {

      localStorage.setItem("token", res.data.token)

      alert("Login successful")

    } else {

      alert("Invalid credentials")

    }

  } catch (err: any) {

    console.error(err?.response?.data)

    alert("Login failed")

  }

}

return(

<div>

<h2>Login / Register</h2>

<input
  onChange={e=>setEmail(e.target.value)}
  placeholder="email"
/>

<input
  type="password"
  onChange={e=>setPassword(e.target.value)}
  placeholder="password"
/>

<br/><br/>

<button onClick={login}>Login</button>

<br/><br/>

<button onClick={register}>Register</button>

</div>

)

}