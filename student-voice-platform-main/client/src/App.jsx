import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './components/Login'
import Home from './components/Home'
import Registration from './components/Registration'
import ResetPassword from './components/ResetPassword'
import SubmitReport from './components/SubmitReport'
import Success from './components/Success'
import MyReports from './components/MyReports'
import AllReports from './components/AllReports'
import ReportDetails from './components/ReportDetails'
import About from './components/About'
import EditReport from './components/EditReport'
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'
import { useSelector } from 'react-redux'

function App() {
  const {email,role}=useSelector((state)=>state.user.user);
  const start=role=="admin"?"/allreports":"/home";
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={email?<Navigate to={start} replace/>:<Login/>}/>
        <Route path="/register" element={<Registration/>}/>
        <Route path="/reset" element={<ResetPassword/>}/>
        <Route path="/home" element={email?(role=="admin"?<Navigate to="/allreports" replace/>:<Home/>):<Navigate to="/" replace/>}/>
        <Route path="/submit" element={email?(role=="admin"?<Navigate to="/allreports" replace/>:<SubmitReport/>):<Navigate to="/" replace/>}/>
        <Route path="/success" element={email?(role=="admin"?<Navigate to="/allreports" replace/>:<Success/>):<Navigate to="/" replace/>}/>
        <Route path="/edit/:id" element={email?(role=="admin"?<Navigate to="/allreports" replace/>:<EditReport/>):<Navigate to="/" replace/>}/>
        <Route path="/myreports" element={email?(role=="admin"?<Navigate to="/allreports" replace/>:<MyReports/>):<Navigate to="/" replace/>}/>
        <Route path="/allreports" element={email?(role=="admin"?<AllReports/>:<Navigate to="/home" replace/>):<Navigate to="/" replace/>}/>
        <Route path="/report/:id" element={email?<ReportDetails/>:<Navigate to="/" replace/>}/>
        <Route path="/about" element={email?<About/>:<Navigate to="/" replace/>}/>
        <Route path="*" element={<Navigate to={email?start:"/"} replace/>}/>
      </Routes>
    </BrowserRouter>
  )
}
export default App
