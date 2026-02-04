import { Link } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";


export default function Header() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ================= TOP INFO BAR (DESKTOP ONLY) ================= */}
      <div className="hidden lg:flex justify-between items-center px-10 py-4">
        <h1 className="text-2xl font-serif text-[var(--primary)]">
          ANBU <span className="text-[var(--secondary)]">HOSPITAL</span>
        </h1>

        <div className="flex gap-8 text-sm text-[var(--primary)]">
          <div>
            <p className="text-[var(--secondary)] font-semibold">EMERGENCY</p>
            <p>99524-04890</p>
          </div>
          <div>
            <p className="text-[var(--secondary)] font-semibold">WORK HOUR</p>
            <p>09:00 - 20:00 Everyday</p>
          </div>
          <div>
            <p className="text-[var(--secondary)] font-semibold">LOCATION</p>
            <p>TIRUPUR</p>
          </div>
        </div>
      </div>

      {/* ================= NAVBAR ================= */}
      <nav className="bg-[var(--primary)] text-white px-6 md:px-10 py-4 relative">
        <div className="flex justify-between items-center">

          <Link to="/" className="flex items-center gap-3">
  <img
    src={logo}
    alt="Anbu Hospitals Logo"
    className="h-10 logo-blue" 
  />
</Link>


          {/* DESKTOP MENU */}
          <ul className="hidden md:flex gap-6">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/doctors">Doctors</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>

          {/* DESKTOP ADMIN BUTTON */}
       
          <nav className="flex gap-6 items-center">
        <button
          onClick={() => navigate("/login")}
          className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-800 transition"
        >
          Admin Login
        </button>
      </nav>

         
          {/* HAMBURGER (MOBILE) */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="md:hidden mt-4 bg-[var(--primary)] border-t border-white/20 pt-4">
            <ul className="flex flex-col gap-4">
              <li><Link onClick={() => setOpen(false)} to="/">Home</Link></li>
              <li><Link onClick={() => setOpen(false)} to="/about">About</Link></li>
              <li><Link onClick={() => setOpen(false)} to="/services">Services</Link></li>
              <li><Link onClick={() => setOpen(false)} to="/doctors">Doctors</Link></li>
              <li><Link onClick={() => setOpen(false)} to="/contact">Contact</Link></li>
            </ul>

            {/* MOBILE ADMIN BUTTON */}
            <button
  className="
    w-full
    bg-[var(--button)]
    text-[var(--primary)]
    py-3
    rounded-full
    font-semibold
    cursor-pointer
    transition-all
    hover:shadow-md
    active:scale-95
  "
>
  Admin Login
</button>

          </div>
        )}
      </nav>
    </>
  );
}
