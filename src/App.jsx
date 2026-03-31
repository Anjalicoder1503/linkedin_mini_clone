import Footer from "./components/footer/footer";
import Navbar1 from "./components/navbar1/navbar1";
import {LandingPage} from "./pages/landingPage/landingPage";
import {Routes,Route} from 'react-router-dom'
import Signup from "./pages/signup/signup";
import { Signin } from "./pages/signup/signin";
export default function App() {
  return (
    <div className="bg-gray-100 min-h-screen w-full box-border">
      <Navbar1/>
      <Routes>
        <Route path="/" element={<LandingPage/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/signin" element={<Signin/>}/>
      </Routes>
      <Footer/>
    </div>
  );
}