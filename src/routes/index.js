import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import Dashboard  from "../pages/dashboard";

// import PrivateRoute from "./privateRoute";
import Layout from "../layout";
import { DetailEvent } from "../components/events/detail-event";
import { Miongozo } from "../components/miongozo";
import { FAQs } from "../pages/faqs";
import { Picture, Video, Speech,} from "../pages/media";
import { Chater, Document, Guideline, Research,} from "../pages/publication"
import { Background, Mission, Advisory } from "../pages/aboutUs";
import { ContactUs } from "../components/contactUs";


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
          <Route path="/publication/customer-services-charter" element={<Chater/>} />
          <Route path="/publication/document-information" element={<Document/>} />
          <Route path="/publication/guideline" element={<Guideline/>} />
          <Route path="/publication/research" element={<Research/>} />
          <Route path="/about/background" element={<Background/>} />
          <Route path="/about/mission-vision" element={<Mission/>} />
          <Route path="/about/advisory-body" element={<Advisory/>} />
          <Route path="/contact-us" element={<ContactUs />} />

        </Route>
      </Routes>
    </>
  );
}
