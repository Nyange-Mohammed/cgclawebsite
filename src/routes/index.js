import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import Dashboard  from "../pages/dashboard";

// import PrivateRoute from "./privateRoute";
import Layout from "../layout";
import { DetailEvent } from "../components/events/detail-event";
import { Miongozo } from "../components/miongozo";
import { FAQs } from "../pages/faqs";
import { Picture, Video, Speech,} from "../pages/media";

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
           <Route
            exact
            path="/detail-event/:id"
            element={
                <DetailEvent />
            }
          />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/guidelines" element={<Miongozo />} />
          <Route path="/media-center/picture" element={<Picture />} />
          <Route path="/media-center/video" element={<Video />} />
          <Route path="/media-center/speech" element={<Speech />} />
        </Route>
      </Routes>
    </>
  );
}
