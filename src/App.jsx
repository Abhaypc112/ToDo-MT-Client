import { Box, Typography } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import Auth from "./components/Auth";
import UserNav from "./components/UserNav";

function App() {
  return (
    <div>
      <UserNav/>
      <Routes>
        <Route path="/" element={<Auth/>}/>
        <Route path="/auth" element={<Auth/>}/>
      </Routes>
    </div>
  );
}

export default App;