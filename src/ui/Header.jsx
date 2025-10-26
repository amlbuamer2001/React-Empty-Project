import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <div className="container d-flex justify-content-between align-items-center bg-secondary p-3">
      <div className="nav-logo">
        logo
      </div>
        <ul className="nav-items d-flex gap-4">
          <li className="nav-item">
            <Link to="/">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/counter">Counter</Link>
          </li>
          <li className="nav-item">
            <a href="#services">Services</a>
          </li>
          <li className="nav-item">
            <a href="#contact">Contact</a>
          </li>
        </ul>
    </div>
    </header>
  )
}
