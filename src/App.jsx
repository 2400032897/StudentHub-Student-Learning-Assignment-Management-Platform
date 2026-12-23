
import { Routes, Route, Link } from 'react-router-dom'

function Home() {
  return <h1>Welcome to StudentHub</h1>
}

function Login() {
  return <h1>Login Page</h1>
}

function Register() {
  return <h1>Register Page</h1>
}

function NotFound() {
  return <h1>404 - Page Not Found</h1>
}

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> |{' '}
        <Link to="/login">Login</Link> |{' '}
        <Link to="/register">Register</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App
