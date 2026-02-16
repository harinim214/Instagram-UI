import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";

import Layout from "./Layout.jsx";   // IMPORTANT
import Feed from "./Feed.jsx";
import ViewStory from "./ViewStory.jsx";
import Profile from "./Profile.jsx";
import Search from "./Search.jsx";
import Messages from "./Messages.jsx";
import Explore from "./Explore.jsx";
import Reels from "./Reels.jsx";
import Notifications from "./Notifications.jsx";
import Create from "./Create.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,   // Sidebar layout wrapper
    children: [
      { index: true, element: <Feed /> },
      { path: "search", element: <Search /> },
      { path: "explore", element: <Explore /> },
      { path: "reels", element: <Reels /> },
      { path: "messages", element: <Messages /> },
      { path: "notifications", element: <Notifications /> },
      { path: "create", element: <Create /> },
      { path: "profile", element: <Profile /> },
    ],
  },
  {
    path: "/story/:id/:tot",
    element: <ViewStory />,
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
