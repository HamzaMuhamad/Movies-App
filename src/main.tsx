import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Content from "./pages/content/Content";
import Search from "./pages/search/Search";
import Home from "./pages/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { movies, tvShows, search } from "./util/API";

import Layout from "./components/layout/Layout";
import Actors from "./pages/actors/Actors";
import {
  ActorDetailsRoute,
  MovieDetailsRoute,
  TvDetailsRoute,
} from "./routes/DetailRoutes";

const router = createBrowserRouter([

  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        Component: Home
      },
    
      {
        path: "movies",
        loader: async () => {
          return [...movies.results]
        },
        Component: Content
      },
    
      {
        path: "tv",
        loader: async () => {
          return [...tvShows.results]
        },
        Component: Content
      },
    
      {
        path: "people",
        Component: Actors
      },
      {
        path: "movies/:id",
        Component: MovieDetailsRoute
      },
      {
        path: "tv/:id",
        Component: TvDetailsRoute
      },
      {
        path: "people/:id",
        Component: ActorDetailsRoute
      },
    
      {
        path: "search",
        loader: async ({request}) => {
          const requestURL = new URL(request.url);
          const searchParams = requestURL.searchParams;
          const query = searchParams.get("query")?.trim() ?? "";
          const page = searchParams.get("page") ?? "1";

          if (!query) {
            return {page: 1, results: [], total_pages: 0, total_results: 0};
          }

          return await search(query, page);
        },
        Component: Search
      }
    ]
  },
], {
  basename: import.meta.env.BASE_URL,
})

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <section>

      <RouterProvider router={router} />
    </section>
  </StrictMode>,
);
