import { useNavigate } from "react-router";
import { useState } from "react";

export function SplashPage() {
  const navigate = useNavigate();
  const [showGradeSelect, setShowGradeSelect] = useState(false);
  const [isGuest, setIsGuest] = useState(false);

  const handleLoginClick = () => {
    setIsGuest(false);
    setShowGradeSelect(true);
  };

  const handleGuestClick = () => {
    setIsGuest(true);
    setShowGradeSelect(true);
  };

  const handleGradeSelect = (_grade: string) => {
    navigate("/main");
  };

  if (showGradeSelect) {
    return (
      <div
        className="mx-auto flex flex-col items-center justify-center bg-white"
        style={{ width: "390px", height: "100dvh", maxHeight: "100dvh" }}
      >
        <div className="text-center mb-8">
          <div
            className="text-4xl mb-3"
            style={{ fontSize: "40px" }}
          >
            🎒
          </div>
          <h1 style={{ fontSize: "24px", fontWeight: 700, color: "#1A1A1A" }}>
            选择年级
          </h1>
          <p style={{ fontSize: "14px", color: "#666666", marginTop: "8px" }}>
            {isGuest ? "游客体验模式" : "帮我们了解你的学习阶段"}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 w-full px-4">
          {["幼儿园大班", "小学一年级上", "小学一年级下", "小学二年级"].map((grade) => (
            <button
              key={grade}
              onClick={() => handleGradeSelect(grade)}
              className="flex items-center justify-center"
              style={{
                height: "64px",
                borderRadius: "16px",
                background: "#F5F7FA",
                border: "2px solid #E5E5E5",
                color: "#1A1A1A",
                fontSize: "16px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "#4A90E2";
                (e.currentTarget as HTMLButtonElement).style.background = "#EEF4FD";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "#E5E5E5";
                (e.currentTarget as HTMLButtonElement).style.background = "#F5F7FA";
              }}
            >
              {grade}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="mx-auto relative overflow-hidden flex flex-col"
      style={{ width: "390px", height: "100dvh", maxHeight: "100dvh" }}
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(160deg, #E8F4FD 0%, #FFF8E7 50%, #E8F9EF 100%)",
        }}
      />

      {/* Decorative circles */}
      <div
        className="absolute"
        style={{
          top: "-60px",
          right: "-60px",
          width: "200px",
          height: "200px",
          borderRadius: "50%",
          background: "rgba(74, 144, 226, 0.12)",
        }}
      />
      <div
        className="absolute"
        style={{
          bottom: "200px",
          left: "-40px",
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          background: "rgba(255, 149, 0, 0.1)",
        }}
      />
      <div
        className="absolute"
        style={{
          top: "300px",
          right: "-30px",
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          background: "rgba(80, 200, 120, 0.12)",
        }}
      />

      {/* Floating pinyin letters */}
      {["ā", "bō", "pá", "mǎ", "fà", "ōu", "ǐ"].map((py, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            top: `${80 + idx * 80}px`,
            left: idx % 2 === 0 ? `${20 + idx * 15}px` : "auto",
            right: idx % 2 !== 0 ? `${10 + idx * 12}px` : "auto",
            fontSize: "24px",
            fontWeight: 700,
            color: ["#4A90E2", "#FF9500", "#50C878"][idx % 3],
            opacity: 0.25,
            userSelect: "none",
          }}
        >
          {py}
        </div>
      ))}

      {/* Main content */}
      <div className="relative flex flex-col items-center" style={{ paddingTop: "160px" }}>
        {/* Logo */}
        <div
          className="flex items-center justify-center mb-4"
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "30px",
            background: "linear-gradient(135deg, #4A90E2, #357ABD)",
            boxShadow: "0 8px 32px rgba(74,144,226,0.35)",
          }}
        >
          <span style={{ fontSize: "56px" }}>📚</span>
        </div>

        {/* App name */}
        <h1
          style={{
            fontSize: "32px",
            fontWeight: 800,
            color: "#1A1A1A",
            letterSpacing: "4px",
            marginBottom: "8px",
          }}
        >
          趣学拼音
        </h1>
        <p style={{ fontSize: "15px", color: "#666666", letterSpacing: "1px" }}>
          让拼音学习更有趣！
        </p>

        {/* Mascot area */}
        <div
          className="flex items-center gap-4 mt-8"
          style={{
            background: "rgba(255,255,255,0.8)",
            borderRadius: "20px",
            padding: "12px 20px",
            border: "1px solid #E5E5E5",
          }}
        >
          <span style={{ fontSize: "36px" }}>🐼</span>
          <div>
            <p style={{ fontSize: "14px", fontWeight: 600, color: "#1A1A1A" }}>
              大熊猫 拼拼陪你学！
            </p>
            <p style={{ fontSize: "12px", color: "#666666" }}>
              声母 + 韵母 + 四声调，轻松掌握！
            </p>
          </div>
        </div>
      </div>

      {/* Bottom buttons */}
      <div
        className="absolute left-0 right-0 flex flex-col gap-3"
        style={{ bottom: "132px", padding: "0 16px" }}
      >
        <button
          onClick={handleLoginClick}
          className="flex items-center justify-center"
          style={{
            width: "100%",
            height: "56px",
            borderRadius: "16px",
            background: "#4A90E2",
            color: "#FFFFFF",
            fontSize: "16px",
            fontWeight: 700,
            border: "none",
            cursor: "pointer",
            boxShadow: "0 4px 16px rgba(74,144,226,0.4)",
          }}
        >
          家长注册 / 登录
        </button>
        <button
          onClick={handleGuestClick}
          className="flex items-center justify-center"
          style={{
            width: "100%",
            height: "56px",
            borderRadius: "16px",
            background: "#FFFFFF",
            color: "#4A90E2",
            fontSize: "16px",
            fontWeight: 700,
            border: "2px solid #4A90E2",
            cursor: "pointer",
          }}
        >
          游客体验
        </button>
      </div>

      {/* Bottom note */}
      <div
        className="absolute bottom-0 left-0 right-0 text-center"
        style={{ paddingBottom: "24px" }}
      >
        <p style={{ fontSize: "12px", color: "#999999" }}>
          登录即代表同意《用户协议》和《隐私政策》
        </p>
      </div>
    </div>
  );
}