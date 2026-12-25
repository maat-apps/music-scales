import { lazy, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";

import { AppLockGate } from "../components/app-lock-gate";

const HomeView = lazy(() =>
  import("../views/home/home-view").then((m) => ({ default: m.HomeView })),
);

const SearchView = lazy(() =>
  import("../views/search/search-view").then((m) => ({
    default: m.SearchView,
  })),
);

export function AppRouter() {
  // Held here so the search's keys survive a look at a found scale.
  const [picked, setPicked] = useState<number[]>([]);

  return (
    <AppLockGate>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route
            path="/search"
            element={<SearchView picked={picked} onPick={setPicked} />}
          />
        </Routes>
      </BrowserRouter>
    </AppLockGate>
  );
}
