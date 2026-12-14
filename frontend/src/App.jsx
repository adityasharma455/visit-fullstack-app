import { BrowserRouter, Routes, Route } from "react-router-dom";
import AllNotes from "./features/notes/pages/AllNotes";
import CreateNotes from "./features/notes/pages/CreateNotes";
import SignUp from "./features/auth/pages/signUp";
import Login from "./features/auth/pages/logIn";
import Profile from "./features/profile/pages/Profile";
import CreateVisit from "./features/vists/pages/CreateVisit";
import GetAllVisits from "./features/vists/pages/GetAllVisits";
import Home from "./features/home/pages/Home";

function App(){
  return(
   <BrowserRouter>
   <Routes>
    <Route path="/home" element={<Home/>} />
    <Route path="/visits" element={<GetAllVisits/>} />
    <Route path="/createVisit" element={<CreateVisit/>} />
    <Route path="/" element={<SignUp/>}/>
    <Route path="/signup" element={<SignUp/>}/>
    <Route path="/notes" element={<AllNotes/>}/>
    <Route path="/createNotes" element = {<CreateNotes/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/profile" element = {<Profile/>} />
   </Routes>
   </BrowserRouter>
  )
}

export default App;
