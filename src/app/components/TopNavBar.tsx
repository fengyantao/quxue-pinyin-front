import { useNavigate } from "react-router";
import { ChevronLeft } from "lucide-react";
import { ReactNode } from "react";

interface TopNavBarProps {
  title: string;
  onBack?: () => void;
  rightElement?: ReactNode;
  showBack?: boolean;
}

export function TopNavBar({ title, onBack, rightElement, showBack = true }: TopNavBarProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  return (
    <div
      className="flex items-center justify-between bg-white"
      style={{
        height: "44px",
        padding: "0 16px",
        borderBottom: "1px solid #E5E5E5",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div className="w-10">
        {showBack && (
          <button
            onClick={handleBack}
            className="flex items-center justify-center"
            style={{ width: "44px", height: "44px", marginLeft: "-12px" }}
          >
            <ChevronLeft size={24} color="#1A1A1A" />
          </button>
        )}
      </div>
      <span style={{ fontSize: "20px", fontWeight: 600, color: "#1A1A1A" }}>{title}</span>
      <div className="w-10 flex justify-end">{rightElement}</div>
    </div>
  );
}
