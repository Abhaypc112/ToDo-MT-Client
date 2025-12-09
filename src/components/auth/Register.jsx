import { Box, Button, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { NavLink, useNavigate } from "react-router-dom";
import { registerUser } from '../../apis/authApi';
import { toast } from "react-toastify";

const Register = () => {
 const navigate = useNavigate()
  const [authData, setAuthData] = useState({
    name : "",
    username : "",
    password : ""
  })
  const [error, setError] = useState("")

  const handleOnchange = (event) => {
    const {name, value} = event.target;
    setAuthData({...authData,[name]:value})
  }

  const handleOnClick = async() => {
    await registerUser(authData)
    .then((res) => {
      localStorage.setItem('accessToken', res.accessToken);
      localStorage.setItem('name', res.name);
      toast.success("Register successful!");
    })
    .catch((err) => {
      setError(err.response.data.message)
      toast.error(err.response.data.message);
    })
    if(error !== " ") navigate('/todos')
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
        <Typography variant="caption" gutterBottom sx={{ display: 'block' }}>
        {error && error}
      </Typography>
          <TextField onChange={(e) => handleOnchange(e)} name='name' id="standard-basic" label="Name" variant="standard" sx={{width : "250px"}} />
          <TextField onChange={(e) => handleOnchange(e)} name='username' id="standard-basic" label="Email" variant="standard" sx={{width : "250px"}} />
          <TextField onChange={(e) => handleOnchange(e)} name='password' id="standard-basic" label="Password" variant="standard" sx={{width : "250px"}} />
          <Button onClick={handleOnClick} variant="contained" sx={{width : "250px"}} >Register</Button>
          <NavLink to="/login" style={{ marginRight: "15px", color: "blue", textDecoration: "none" }}>
            Login ?
          </NavLink>
       </Box>
      </div>
  )
}

export default Register
