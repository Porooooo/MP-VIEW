import { BrowserRouter, Routes, Route, Link } from "react-router-dom"

// pages
import Landing from "./pages/Landing"
import Dashboard from "./pages/Dashboard"
import CreateAL from "./pages/CreateAL"
import UpdateAL from "./pages/UpdateAL"
import Login from "./pages/Login"

function App() {
  return (
    <BrowserRouter>
      <nav>
        <div className="nav-container">
          <Link to="/" className="logo">
            <span className="logo-icon">📊</span>
            <h1>AL Performance System</h1>
          </Link>
          <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
          </div>
        </div>
      </nav>
      
      <div className="container">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create" element={<CreateAL />} />
          <Route path="/:id" element={<UpdateAL />} />
        </Routes>
      </div>
      
      <footer>
        <div className="footer-content">
          <p>© 2024 Partner Performance Management System</p>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/create">Add AL</Link>
          </div>
        </div>
      </footer>
    </BrowserRouter>
  );
}

export default App