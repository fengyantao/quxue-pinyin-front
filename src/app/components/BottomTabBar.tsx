import { useNavigate, useLocation } from "react-router";
import { Home, BookOpen, Trophy, Users } from "lucide-react";

const tabs = [
  { label: "首页", icon: Home, path: "/main" },
  { label: "学拼音", icon: BookOpen, path: "/main/learn" },
  { label: "闯关乐园", icon: Trophy, path: "/main/adventure" },
  { label: "家长中心", icon: Users, path: "/main/parent" },
];

export function BottomTabBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/main") return location.pathname === "/main";
    return location.pathname.startsWith(path);
  };

  return (
    <div
      className="fixed bottom-0 left-1/2 -translate-x-1/2 bg-white border-t flex"
      style={{
        width: "390px",
        height: "83px",
        borderColor: "#E5E5E5",
        paddingBottom: "16px",
        zIndex: 100,
      }}
    >
      {tabs.map((tab) => {
        const active = isActive(tab.path);
        const Icon = tab.icon;
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className="flex-1 flex flex-col items-center justify-center gap-1"
            style={{ color: active ? "#4A90E2" : "#666666" }}
          >
            <Icon size={22} />
            <span style={{ fontSize: "12px", lineHeight: "16px" }}>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
