import { Outlet } from "react-router-dom";
import UserNav from "../components/UserNav";

export default function Layout() {
  return (
    <>
      <UserNav />
      <main style={{ padding: "20px" }}>
        <Outlet /> 
      </main>
    </>
  );
}
