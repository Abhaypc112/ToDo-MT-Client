import { Box } from '@mui/material'
import React from 'react'

const UserNav = () => {
  return (
      <Box sx={{
        width : "100%",
        boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
        height : "70px",
        display:"flex",
        alignItems:"center",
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
      </Box>
  )
}

export default UserNav
