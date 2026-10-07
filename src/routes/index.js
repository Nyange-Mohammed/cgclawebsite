import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import Dashboard  from "../pages/dashboard";

// import PrivateRoute from "./privateRoute";
import Layout from "../layout";
// import { FirstLogin, LockScreen, Login, OTP, Reset, User } from "../pages/auth";
// import News from "../pages/news";
// import Category from "../pages/category";
// import Sliders from "../pages/slider"
// import Announcement from "../pages/announcement";
// import Forms from "../pages/forms";
// // import Error from "../pages/error";

// import { useInactivityLogout } from "../utils";
// import Publications from "../pages/publication";
// import Chiefs from "../pages/cheif";
// import Guidelines from "../pages/guideline";


export default function Routers() {
  // const logoutTime = 15 * 60 * 1000;

  // useInactivityLogout(logoutTime);

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route
            exact
            path="/"
            element={
              
                <Dashboard />
            
            }
          />
          {/* <Route
            exact
            path="/user"
            element={
              <PrivateRoute>
                <User />
              </PrivateRoute>
            }
          />
           <Route
            exact
            path="/news"
            element={
              <PrivateRoute>
                <News />
              </PrivateRoute>
            }
          />
          <Route
            exact
            path="/sliders"
            element={
              <PrivateRoute>
                <Sliders />
              </PrivateRoute>
            }
          />
          <Route
            exact
            path="/categorys"
            element={
              <PrivateRoute>
                <Category />
              </PrivateRoute>
            }
          />
          <Route
            exact
            path="/announcements"
            element={
              <PrivateRoute>
                <Announcement /> 
              </PrivateRoute>
            }
          />
          <Route
            exact
            path="/forms"
            element={
              <PrivateRoute>
                <Forms /> 
              </PrivateRoute>
            }
          />
          <Route
            exact
            path="/publications"
            element={
              <PrivateRoute>
                <Publications /> 
              </PrivateRoute>
            }
          />
          <Route
            exact
            path="/cheif"
            element={
              <PrivateRoute>
                <Chiefs /> 
              </PrivateRoute>
            }
          />
          <Route
            exact
            path="/guidelines"
            element={
              <PrivateRoute>
                <Guidelines /> 
              </PrivateRoute>
            }
          /> */}
        
        </Route>
      </Routes>
    </>
  );
}
