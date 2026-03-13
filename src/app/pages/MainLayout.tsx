import { Outlet } from "react-router";
import { BottomTabBar } from "../components/BottomTabBar";

export function MainLayout() {
  return (
    <div
      className="relative mx-auto overflow-hidden bg-[#F5F7FA]"
      style={{ width: "390px", minHeight: "100dvh", maxHeight: "100dvh" }}
    >
      <div style={{ paddingBottom: "83px", height: "100dvh", overflowY: "auto" }}>
        <Outlet />
      </div>
      <BottomTabBar />
    </div>
  );
}
