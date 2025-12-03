import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Components/Home/Home";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Login from "../Pages/Login/Login";
import Registation from "../Pages/Registation/Registation";
import MyProfile from "../Components/MyProfile/MyProfile";
import Alltoys from "../Components/Alltoys/alltoys";
import PrivateRoute from "../provider/PrivateRoute";
import ToyDetails from "../Components/ToyDetails/ToyDetails";
import ForgetPassword from "../Pages/Login/forgetpassword";
import AboutUs from "../Components/AboutUs/AboutUs";
import ContactUs from "../Components/ContactUs/ContactUs";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: () => fetch("/populer.json"),
        element: <Home />,
      },
      {
        path: "Home",
        loader: () => fetch("/populer.json"),
        element: <Home />,
      },
      {
        path: "MyProfile",
        element: (
          <PrivateRoute>
            <MyProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "Alltoys",
        loader: () => fetch("/alltoys.json"),
        element: <Alltoys />,
      },
      {
        path: "AboutUs",
        element: <AboutUs />,
      },
      {
        path: "ContactUs",
        element: <ContactUs />,
      },
      {
        path: "ToyDetails/:id",
        loader: () => fetch("/alltoys.json"),
        element: <ToyDetails />,
      },
    ],
  },
  {
    path: "Login",
    element: <Login />,
  },
  {
    path: "Registation",
    element: <Registation />,
  },
  {
    path: "forget-password",
    element: <ForgetPassword />,
  },
]);
