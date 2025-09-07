import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";

export default function SiteHeader(){
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <div className="navbar bg-base-100/90 backdrop-blur shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost normal-case text-2xl font-extrabold tracking-tight">
            snapcart
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Link className="btn btn-ghost" to="/">Shop</Link>
          <Link className="btn btn-ghost" to="/cart">Cart</Link>
          {user ? (
            <div className="flex items-center gap-2">
              <span className="hidden md:inline opacity-70">Hi, {user.name?.split(" ")[0] || "User"}</span>
              <button className="btn btn-outline" onClick={()=>{ logout(); nav("/"); }}>
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link className="btn" to="/login">Login</Link>
              <Link className="btn btn-outline" to="/signup">Signup</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
