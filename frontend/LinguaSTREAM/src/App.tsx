import { BrowserRouter, Routes, Route } from "react-router-dom"
import VisitorHome from "./pages/visitor/VisitorHome"
import Navbar from "./components/Navbar";
import LogIn from "./pages/loginSignup/LogIn";
import Signup from "./pages/loginSignup/SignUp";

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element = {<Navbar/>}>
            <Route index element = {<VisitorHome/>}/>
            <Route path="/login" element = {<LogIn/>}/>
            <Route path="/signup" element = {<Signup/>}/>
            <Route path="/success" element = {<VisitorHome/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
};

export default App;

