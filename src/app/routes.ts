import { createBrowserRouter } from "react-router";
import { SplashPage } from "./pages/SplashPage";
import { MainLayout } from "./pages/MainLayout";
import { HomePage } from "./pages/HomePage";
import { LearnPinyinPage } from "./pages/LearnPinyinPage";
import { LessonDetailPage } from "./pages/LessonDetailPage";
import { AdventurePage } from "./pages/AdventurePage";
import { ParentCenterPage } from "./pages/ParentCenterPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashPage,
  },
  {
    path: "/main",
    Component: MainLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "learn", Component: LearnPinyinPage },
      { path: "adventure", Component: AdventurePage },
      { path: "parent", Component: ParentCenterPage },
    ],
  },
  {
    path: "/lesson/:id",
    Component: LessonDetailPage,
  },
]);
