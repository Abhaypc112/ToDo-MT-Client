import { Box, Button, TextField } from '@mui/material';
import { useState } from 'react';
import { loginUser } from '../../apis/authApi';
import { Link, NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


const Login = () => {
    const [authData, setAuthData] = useState({
        username : "",
        password : ""
      })
        const [error, setError] = useState("")
    const navigate = useNavigate()
      const handleOnchange = (event) => {
        const {name, value} = event.target;
        setAuthData({...authData,[name]:value})
      }
    
      const handleOnClick = async() => {
          await loginUser(authData)
          .then((res) => {
            localStorage.setItem('accessToken', res.accessToken);
            localStorage.setItem('name', res.name);
            toast.success("Login successful!");
          })
          .catch((err) => {
            setError(err.response.data.message)
            toast.error(err.response.data.message);
          })
          if(error !== " "){
            navigate('/todos')
          }
        }
  return (
    <div>
       <Box sx={{
        height : "80vh",
        display : 'flex',
        flexDirection : 'column',
        alignItems : 'center',
        justifyContent : 'center',
        gap:2
       }}>
          <TextField onChange={(e) => handleOnchange(e)} name='username' id="standard-basic" label="Email" variant="standard" sx={{width : "250px"}} />
          <TextField onChange={(e) => handleOnchange(e)} name='password' id="standard-basic" label="Password" variant="standard" sx={{width : "250px"}} />
          <Button onClick={handleOnClick} variant="contained" sx={{width : "250px"}} >Login</Button>
          <NavLink to="/register" style={{ marginRight: "15px", color: "blue", textDecoration: "none" }}>
            Register ?
          </NavLink>
       </Box>
      </div>
  )
}

export default Login
