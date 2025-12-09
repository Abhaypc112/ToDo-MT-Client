import { Box, Button, Typography } from '@mui/material'
import React from 'react'
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import LogOutModal from './modal/LogOutModal';

const UserNav = () => {
   const navigate = useNavigate()
  const name = localStorage.getItem('name');
  const handelLogOut = () => {
    localStorage.clear()
    navigate('/login')
    toast.success("LogOut successful!");
  }
  return (
      <Box sx={{
        width : "100%",
        boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
        height : "70px",
        display:"flex",
        alignItems:"center",
        justifyContent:"space-between"
      }}>
        <Box
            component="img"
            src='src/assets/logo1.png'
            alt='img'
            sx={{
                width:150,
                height:50,
                marginLeft:"10px"
            }}
        >
        </Box>
        {
          name && <Box sx={{marginRight:"20px"}}> <LogOutModal data={{handelLogOut}}/></Box>
        }
      </Box>
  )
}

export default UserNav  
