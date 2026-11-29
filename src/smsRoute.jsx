import { BrowserRouter, Route, Routes } from "react-router";
import AddMessage from "./components/AddMessage";
import App from "./components/App";
import AddContact from "./components/AddContact";
import AddLibrary from "./components/AddLibrary";
import AddGroup from "./components/AddGroup";
import Pagenotfound from "./components/Pagenotfound";
import Homepage from "./components/Homepage";

const smsRoute = (
  <BrowserRouter>
  <Routes>
      <Route path="/" element={<App/>}>
        <Route path="" element={<Homepage/>} />
        <Route path="home" element={<Homepage/>} />
        <Route path="add-message" element = {<AddMessage/>}/>
        <Route path="add-contact" element = {<AddContact/>}/>
        <Route path="add-library" element = {<AddLibrary/>}/>
        <Route path="add-group" element = {<AddGroup/>}/>
        <Route path="*" element = {<Pagenotfound/>}/>
        

        
        
        
        




      </Route>
  </Routes>
  </BrowserRouter>
)

export default smsRoute ;