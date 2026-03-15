import {BrowserRouter,Routes,Route} from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Transfer from "./pages/Transfer";
import Statement from "./pages/Statement";
function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/transfer" element={<Transfer/>}/>
      <Route path="/statement" element={<Statement/>}/>


    </Routes>
    </BrowserRouter>
  );
}
export default App;