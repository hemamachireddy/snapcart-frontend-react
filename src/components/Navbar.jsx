import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";

export default function Navbar(){
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <div className="navbar bg-base-100 shadow mb-6">
      <div className="container mx-auto px-4 flex gap-4 items-center">
        <Link className="btn btn-ghost text-xl" to="/">snapcart</Link>
        <div className="flex-1" />
        <Link className="btn btn-ghost" to="/">Items</Link>
        <Link className="btn btn-ghost" to="/cart">Cart</Link>
        {user ? (
          <button className="btn btn-outline" onClick={()=>{ logout(); nav("/"); }}>
            Logout
          </button>
        ) : (
          <>
            <Link className="btn" to="/login">Login</Link>
            <Link className="btn btn-outline" to="/signup">Signup</Link>
          </>
        )}
      </div>
    </div>
  );
}
