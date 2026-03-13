import { useNavigate } from "react-router";
import { useState } from "react";
import { Trophy, Medal, Lock } from "lucide-react";

const adventureTabs = ["专项练习", "趣味闯关"];

const levels = [
  {
    id: 1,
    name: "单韵母森林",
    emoji: "🌳",
    status: "done",
    stars: 3,
    description: "认识 a o e i u ü",
    color: "#50C878",
    bg: "#E8F9EF",
  },
  {
    id: 2,
    name: "声母山谷",
    emoji: "🏞️",
    status: "current",
    stars: 2,
    description: "掌握 b p m f d t n l",
    color: "#4A90E2",
    bg: "#EEF4FD",
  },
  {
    id: 3,
    name: "拼读城堡",
    emoji: "🏰",
    status: "locked",
    stars: 0,
    description: "两拼法综合练习",
    color: "#FF9500",
    bg: "#FFF4E6",
  },
  {
    id: 4,
    name: "复韵母海洋",
    emoji: "🌊",
    status: "locked",
    stars: 0,
    description: "ai ei ui ao ou iu ie",
    color: "#4A90E2",
    bg: "#EEF4FD",
  },
  {
    id: 5,
    name: "鼻韵母雪山",
    emoji: "⛰️",
    status: "locked",
    stars: 0,
    description: "前后鼻音大挑战",
    color: "#9B59B6",
    bg: "#F3EEF9",
  },
  {
    id: 6,
    name: "整体认读岛",
    emoji: "🏝️",
    status: "locked",
    stars: 0,
    description: "16个整体认读音节",
    color: "#FF9500",
    bg: "#FFF4E6",
  },
  {
    id: 7,
    name: "拼读王者峰",
    emoji: "👑",
    status: "locked",
    stars: 0,
    description: "综合大挑战，终极boss",
    color: "#FF3B30",
    bg: "#FFF0F0",
  },
];

const drills = [
  { id: 1, title: "声母专项拼读", emoji: "🎯", count: "24题", difficulty: "初级", color: "#4A90E2" },
  { id: 2, title: "韵母听辨练习", emoji: "👂", count: "18题", difficulty: "初级", color: "#50C878" },
  { id: 3, title: "四声调节练习", emoji: "🎵", count: "20题", difficulty: "中级", color: "#FF9500" },
  { id: 4, title: "易混拼音专练", emoji: "🔄", count: "15题", difficulty: "中级", color: "#FF3B30" },
  { id: 5, title: "综合拼读测试", emoji: "📝", count: "30题", difficulty: "高级", color: "#9B59B6" },
  { id: 6, title: "听写大闯关", emoji: "✏️", count: "25题", difficulty: "高级", color: "#4A90E2" },
];

export function AdventurePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(1);
  const [showLockedModal, setShowLockedModal] = useState(false);
  const [showGameModal, setShowGameModal] = useState<number | null>(null);

  const handleLevelClick = (level: typeof levels[0]) => {
    if (level.status === "locked") {
      setShowLockedModal(true);
    } else {
      setShowGameModal(level.id);
    }
  };

  return (
    <div className="bg-[#F5F7FA] min-h-full relative">
      {/* Top Nav */}
      <div
        className="bg-white flex items-center justify-between px-4 sticky top-0 z-50"
        style={{ height: "44px", borderBottom: "1px solid #E5E5E5" }}
      >
        <span style={{ fontSize: "20px", fontWeight: 700, color: "#1A1A1A" }}>闯关乐园</span>
        <div className="flex gap-2">
          <button className="flex items-center justify-center" style={{ width: "36px", height: "36px" }}>
            <Trophy size={20} color="#FF9500" />
          </button>
          <button className="flex items-center justify-center" style={{ width: "36px", height: "36px" }}>
            <Medal size={20} color="#4A90E2" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div
        className="bg-white sticky z-40 flex justify-center gap-3 py-3"
        style={{ top: "44px", borderBottom: "1px solid #E5E5E5" }}
      >
        {adventureTabs.map((tab, idx) => (
          <button
            key={tab}
            onClick={() => setActiveTab(idx)}
            style={{
              padding: "6px 24px",
              height: "34px",
              borderRadius: "20px",
              background: activeTab === idx ? "#4A90E2" : "#F5F7FA",
              color: activeTab === idx ? "#FFFFFF" : "#666666",
              fontSize: "15px",
              fontWeight: activeTab === idx ? 700 : 400,
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab 0: Drill Mode */}
      {activeTab === 0 && (
        <div className="px-4 py-4 flex flex-col gap-3 pb-6">
          {drills.map((drill) => (
            <div
              key={drill.id}
              className="bg-white flex items-center"
              style={{
                borderRadius: "16px",
                padding: "16px",
                border: "1px solid #E5E5E5",
                cursor: "pointer",
              }}
              onClick={() => navigate("/lesson/1")}
            >
              <div
                className="flex items-center justify-center flex-shrink-0"
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "14px",
                  background: drill.color + "15",
                  marginRight: "14px",
                }}
              >
                <span style={{ fontSize: "28px" }}>{drill.emoji}</span>
              </div>
              <div className="flex-1">
                <div style={{ fontSize: "16px", fontWeight: 600, color: "#1A1A1A", marginBottom: "4px" }}>
                  {drill.title}
                </div>
                <div className="flex gap-2">
                  <span
                    style={{
                      fontSize: "12px",
                      padding: "2px 8px",
                      borderRadius: "10px",
                      background: "#F5F7FA",
                      color: "#666",
                    }}
                  >
                    {drill.count}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      padding: "2px 8px",
                      borderRadius: "10px",
                      background: drill.color + "15",
                      color: drill.color,
                      fontWeight: 600,
                    }}
                  >
                    {drill.difficulty}
                  </span>
                </div>
              </div>
              <button
                style={{
                  padding: "8px 16px",
                  borderRadius: "10px",
                  background: drill.color,
                  color: "#FFF",
                  fontSize: "14px",
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                }}
              >
                开始
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tab 1: Adventure Map */}
      {activeTab === 1 && (
        <div className="px-4 py-4 pb-24">
          {/* Stars count */}
          <div
            className="bg-white flex items-center justify-between mb-4"
            style={{ borderRadius: "12px", padding: "12px 16px", border: "1px solid #E5E5E5" }}
          >
            <div className="flex items-center gap-2">
              <span style={{ fontSize: "20px" }}>⭐</span>
              <span style={{ fontSize: "16px", fontWeight: 700, color: "#1A1A1A" }}>
                我的星星：128颗
              </span>
            </div>
            <div
              style={{
                fontSize: "13px",
                color: "#666",
                background: "#F5F7FA",
                padding: "4px 10px",
                borderRadius: "8px",
              }}
            >
              全国排名 Top 12%
            </div>
          </div>

          {/* Adventure path */}
          <div className="relative flex flex-col items-center">
            {levels.map((level, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div key={level.id} className="relative w-full mb-2">
                  {/* Path connector */}
                  {idx < levels.length - 1 && (
                    <div
                      style={{
                        position: "absolute",
                        bottom: "-20px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "3px",
                        height: "20px",
                        background:
                          level.status !== "locked"
                            ? "linear-gradient(to bottom, #50C878, #4A90E2)"
                            : "#E5E5E5",
                        zIndex: 0,
                      }}
                    />
                  )}

                  {/* Level card */}
                  <div
                    className={`flex items-center gap-3 ${isLeft ? "flex-row" : "flex-row-reverse"}`}
                    onClick={() => handleLevelClick(level)}
                    style={{ cursor: "pointer" }}
                  >
                    {/* Node */}
                    <div
                      className="flex-shrink-0 flex items-center justify-center relative"
                      style={{
                        width: level.status === "current" ? "72px" : "60px",
                        height: level.status === "current" ? "72px" : "60px",
                        borderRadius: "50%",
                        background: level.status === "locked" ? "#F5F7FA" : level.bg,
                        border: `3px solid ${level.status === "locked" ? "#E5E5E5" : level.color}`,
                        boxShadow: level.status === "current"
                          ? `0 0 0 8px ${level.color}20, 0 6px 20px ${level.color}30`
                          : "none",
                        transition: "all 0.3s",
                        zIndex: 1,
                      }}
                    >
                      <span
                        style={{
                          fontSize: level.status === "current" ? "30px" : "24px",
                          filter: level.status === "locked" ? "grayscale(1) opacity(0.5)" : "none",
                        }}
                      >
                        {level.status === "locked" ? "🔒" : level.emoji}
                      </span>
                      {level.status === "current" && (
                        <div
                          style={{
                            position: "absolute",
                            top: "-10px",
                            background: level.color,
                            color: "#FFF",
                            fontSize: "10px",
                            padding: "2px 6px",
                            borderRadius: "8px",
                            fontWeight: 700,
                            whiteSpace: "nowrap",
                          }}
                        >
                          进行中
                        </div>
                      )}
                    </div>

                    {/* Info card */}
                    <div
                      style={{
                        flex: 1,
                        background: level.status === "locked" ? "#F5F7FA" : "#FFFFFF",
                        borderRadius: "14px",
                        padding: "12px 14px",
                        border: `1px solid ${level.status === "locked" ? "#E5E5E5" : level.color + "40"}`,
                        opacity: level.status === "locked" ? 0.7 : 1,
                      }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          style={{
                            fontSize: "15px",
                            fontWeight: 700,
                            color: level.status === "locked" ? "#999" : "#1A1A1A",
                          }}
                        >
                          {level.name}
                        </span>
                        {level.status === "done" && (
                          <div className="flex gap-0.5">
                            {[1, 2, 3].map((s) => (
                              <span key={s} style={{ fontSize: "14px", opacity: s <= level.stars ? 1 : 0.3 }}>
                                ⭐
                              </span>
                            ))}
                          </div>
                        )}
                        {level.status === "locked" && <Lock size={14} color="#CCC" />}
                      </div>
                      <div style={{ fontSize: "13px", color: "#666" }}>{level.description}</div>
                      {level.status === "current" && (
                        <button
                          style={{
                            marginTop: "8px",
                            padding: "6px 14px",
                            borderRadius: "8px",
                            background: level.color,
                            color: "#FFF",
                            fontSize: "13px",
                            fontWeight: 600,
                            border: "none",
                            cursor: "pointer",
                          }}
                        >
                          继续闯关 →
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Locked Modal */}
      {showLockedModal && (
        <div
          className="fixed inset-0 flex items-end justify-center"
          style={{ background: "rgba(0,0,0,0.5)", zIndex: 999 }}
          onClick={() => setShowLockedModal(false)}
        >
          <div
            className="bg-white flex flex-col items-center w-full"
            style={{
              maxWidth: "390px",
              borderRadius: "24px 24px 0 0",
              padding: "32px 24px",
              paddingBottom: "40px",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <span style={{ fontSize: "48px", marginBottom: "12px" }}>🔒</span>
            <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#1A1A1A", marginBottom: "8px" }}>
              关卡未解锁
            </h3>
            <p style={{ fontSize: "15px", color: "#666", textAlign: "center", marginBottom: "24px" }}>
              完成前置关卡，挑战更难的副本！
            </p>
            <button
              onClick={() => setShowLockedModal(false)}
              style={{
                width: "100%",
                height: "52px",
                borderRadius: "14px",
                background: "#4A90E2",
                color: "#FFF",
                fontSize: "16px",
                fontWeight: 700,
                border: "none",
                cursor: "pointer",
              }}
            >
              先完成当前关卡
            </button>
          </div>
        </div>
      )}

      {/* Game Modal */}
      {showGameModal !== null && (
        <div
          className="fixed inset-0 flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.5)", zIndex: 999 }}
          onClick={() => setShowGameModal(null)}
        >
          <div
            className="bg-white flex flex-col items-center"
            style={{ width: "340px", borderRadius: "24px", padding: "32px 24px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <span style={{ fontSize: "56px", marginBottom: "12px" }}>
              {levels.find((l) => l.id === showGameModal)?.emoji}
            </span>
            <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#1A1A1A", marginBottom: "8px" }}>
              {levels.find((l) => l.id === showGameModal)?.name}
            </h3>
            <p style={{ fontSize: "15px", color: "#666", marginBottom: "8px" }}>
              {levels.find((l) => l.id === showGameModal)?.description}
            </p>
            <div className="flex gap-2 mb-6">
              {[
                { emoji: "⭐", label: "3星通过" },
                { emoji: "🏆", label: "奖励30星" },
                { emoji: "🔓", label: "解锁下关" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center"
                  style={{
                    flex: 1,
                    background: "#F5F7FA",
                    borderRadius: "12px",
                    padding: "10px 4px",
                  }}
                >
                  <span style={{ fontSize: "20px" }}>{item.emoji}</span>
                  <span style={{ fontSize: "11px", color: "#666", marginTop: "4px" }}>{item.label}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3 w-full">
              <button
                onClick={() => setShowGameModal(null)}
                style={{
                  flex: 1,
                  height: "48px",
                  borderRadius: "12px",
                  background: "#F5F7FA",
                  color: "#666",
                  fontSize: "15px",
                  border: "1px solid #E5E5E5",
                  cursor: "pointer",
                }}
              >
                取消
              </button>
              <button
                onClick={() => {
                  setShowGameModal(null);
                  navigate("/lesson/1");
                }}
                style={{
                  flex: 2,
                  height: "48px",
                  borderRadius: "12px",
                  background: "#4A90E2",
                  color: "#FFF",
                  fontSize: "15px",
                  fontWeight: 700,
                  border: "none",
                  cursor: "pointer",
                }}
              >
                开始挑战！
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
