import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css'
import Auth from './components/Auth.jsx';
import Dashboard from './components/Dashboard.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
function App() {


  return (
      <Routes>

        <Route path="/" element={<Auth/>}/>
        <Route element={<ProtectedRoute/>}>
        <Route path="/dashboard" element={<Dashboard/>}/>
        </Route>

        <Route path = "*" element={<Navigate to ="/" />} />
      </Routes>
  );
}

export default App
