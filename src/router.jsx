import { createBrowserRouter } from "react-router";

// component imports
import App from "./App.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Projects from "./pages/Projects.jsx";
import ProjectsHome from "./pages/ProjectsHome.jsx";
import OfRedAndWhite from "./projects/of red and white/OfRedAndWhite.jsx";
import TuiMuchDrama from "./projects/tui much drama/TuiMuchDrama.jsx";
import BeyondJadeAndAether from "./projects/beyond jade and aether/BeyondJadeAndAether.jsx";
import AfterEmbers from "./projects/after embers/AfterEmbers.jsx";
import ANightToRemember from "./projects/a night to remember/ANightToRemember.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "about",
        Component: About,
      },
      {
        path: "contact",
        Component: Contact,
      },
      {
        path: "projects",
        Component: Projects,
        children: [
          {
            index: true,
            Component: ProjectsHome,
          },
          {
            path: "of-red-and-white",
            Component: OfRedAndWhite,
          },
          {
            path: "tui-much-drama",
            Component: TuiMuchDrama,
          },
          {
            path: "beyond-jade-and-aether",
            Component: BeyondJadeAndAether,
          },
          {
            path: "after-embers",
            Component: AfterEmbers,
          },
          {
            path: "a-night-to-remember",
            Component: ANightToRemember,
          },
        ],
      },
    ],
  },
]);

export default router;
