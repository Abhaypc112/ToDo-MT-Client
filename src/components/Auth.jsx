import { Box, Button } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import GitHubIcon from '@mui/icons-material/GitHub';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import { googleAuth } from '../apis/authApi';

const Auth = () => {
    const googleLogin = () => {
        window.location.href = "http://localhost:3000/api/v1/auth/google";
    };
  return (
      <Box sx={{
        marginTop :"20px",
        display : "flex",
        flexDirection : "column",
        width : "100%",
        height:"100%",
        justifyContent :"center",
        alignItems : "center",
        gap:"20px",
      }}>
        <Box
          component="img"
          src="src/assets/logo2.png"
          alt="img"
          sx={{
            width:250, height:250
          }}
        >
        </Box>
        <Button variant="contained" sx={{width:"300px", height:"40px", boxShadow:"none", color:"black", background:"#f3f3f3ff"}} startIcon={<GoogleIcon/>}
            onClick={googleLogin}
        >
          Google
        </Button>
        <Button variant="contained" sx={{width:"300px", height:"40px", boxShadow:"none", color:"black", background:"#f3f3f3ff"}} startIcon={<GitHubIcon/>}>
          Git Hub
        </Button>
        <Button variant="contained" sx={{width:"300px", height:"40px", boxShadow:"none", color:"black", background:"#f3f3f3ff"}} startIcon={<LocalPhoneIcon/>}>
          Number
        </Button>
      </Box>
  )
}

export default Auth
