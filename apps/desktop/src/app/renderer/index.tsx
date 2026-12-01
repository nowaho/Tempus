import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import { router } from "@/app/router";

import "@/app/styles/index.css";

import { Provider } from "react-redux";
import {store} from "@/app/store";
import {QueryProvider} from '@/app/queryClient-provider'

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryProvider>
      <Provider store={store}>
        <RouterProvider router={router}/>
      </Provider>
    </QueryProvider>
  </StrictMode>,
);
