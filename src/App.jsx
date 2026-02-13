import {Link, Navigate, Route, Routes} from "react-router";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Login from "./components/Login.jsx";
import Navbar from "./components/Navbar.jsx";
import PageNotFound from "./components/PageNotFound.jsx";
import College from "./components/College.jsx";
import Student from "./components/Student.jsx";
import Department from "./components/Department.jsx";
import Details from "./components/Details.jsx";
import UserList from "./components/UserList.jsx";
import UserDetails from "./components/UserDetails.jsx";

function App() {
  return (
    <>
      <Routes>
          <Route element={<Navbar/>}>
          <Route path="/" element={<Home />} />
              <Route path="/users/list?" element={<UserList/>} />
              <Route path="/users/:id/:name?" element={<UserDetails/>} />
              <Route path='in'>
                  <Route path="/in/user">
                  <Route path="/in/user/about" element={<About />} />
                  <Route path="/in/user/login" element={<Login />} />
                  </Route>
              </Route>
          </Route>
          <Route path="/college" element={<College />}>
              <Route index element={<Student />} />
              <Route path="department" element={<Department />} />
              <Route path="details" element={<Details />} />
          </Route>
          {/*<Route path="/*" element={<PageNotFound />} />*/}
          <Route path="/*" element={<Navigate to='/login'/> }/>
      </Routes>
    </>
  )
}

export default App
