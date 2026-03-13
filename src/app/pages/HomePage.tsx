import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { Bell, ChevronRight, PlayCircle } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const banners = [
  {
    id: 1,
    title: "新课上线",
    subtitle: "声母拼读专项突破",
    color: "linear-gradient(135deg, #4A90E2, #2D6BC4)",
    emoji: "🎯",
    img: "https://images.unsplash.com/photo-1593953443285-bf7335acbca0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
  },
  {
    id: 2,
    title: "拼读活动",
    subtitle: "双倍积分挑战周",
    color: "linear-gradient(135deg, #FF9500, #E07D00)",
    emoji: "⭐",
    img: "https://images.unsplash.com/photo-1562639916-627ffe5f9539?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
  },
  {
    id: 3,
    title: "家长课堂",
    subtitle: "如何引导孩子学拼音",
    color: "linear-gradient(135deg, #50C878, #3A9E5C)",
    emoji: "👨‍👩‍👧",
    img: "https://images.unsplash.com/photo-1505976442149-53a82393903b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
  },
];

const quickFeatures = [
  { id: 1, emoji: "🅰️", label: "声母表" },
  { id: 2, emoji: "🔤", label: "韵母表" },
  { id: 3, emoji: "🔠", label: "整体认读" },
  { id: 4, emoji: "✏️", label: "拼音听写" },
  { id: 5, emoji: "🎮", label: "拼读乐园" },
  { id: 6, emoji: "📖", label: "错题本" },
];

const animations = [
  {
    id: 1,
    title: "单韵母 a o e",
    duration: "3:20",
    views: "12.5万",
    img: "https://images.unsplash.com/photo-1751879182496-375a0a5a2e29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300",
  },
  {
    id: 2,
    title: "声母故事 b p m f",
    duration: "4:15",
    views: "8.3万",
    img: "https://images.unsplash.com/photo-1758272959216-001cf6ef494f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300",
  },
  {
    id: 3,
    title: "四声调歌谣",
    duration: "2:48",
    views: "6.7万",
    img: "https://images.unsplash.com/photo-1758685733530-2c5210b03338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300",
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const [bannerIndex, setBannerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#F5F7FA] min-h-full">
      {/* Top status bar */}
      <div
        className="bg-white flex items-center justify-between px-4"
        style={{ height: "56px", paddingTop: "8px" }}
      >
        <button
          className="flex items-center justify-center rounded-full overflow-hidden"
          style={{ width: "36px", height: "36px", background: "#4A90E2" }}
          onClick={() => navigate("/main/parent")}
        >
          <span style={{ fontSize: "18px" }}>🐼</span>
        </button>
        <span style={{ fontSize: "16px", fontWeight: 600, color: "#1A1A1A" }}>趣学拼音</span>
        <button
          className="flex items-center justify-center"
          style={{ width: "36px", height: "36px" }}
        >
          <Bell size={20} color="#666666" />
        </button>
      </div>

      {/* Greeting */}
      <div className="bg-white px-4 pb-4">
        <p style={{ fontSize: "18px", fontWeight: 600, color: "#1A1A1A", paddingTop: "4px" }}>
          小朋友，今天也要快乐学拼音呀～ 🌟
        </p>
        <p style={{ fontSize: "13px", color: "#666666", marginTop: "4px" }}>
          今日已学：10分钟 &nbsp;|&nbsp; 连续学习 7 天 🔥
        </p>
      </div>

      {/* Banner Carousel */}
      <div className="px-4 mt-3">
        <div
          className="relative overflow-hidden"
          style={{ borderRadius: "16px", height: "160px" }}
        >
          {banners.map((banner, idx) => (
            <div
              key={banner.id}
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                background: banner.color,
                opacity: idx === bannerIndex ? 1 : 0,
                pointerEvents: idx === bannerIndex ? "auto" : "none",
              }}
            >
              <div className="flex h-full items-center justify-between px-6">
                <div>
                  <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>
                    {banner.title}
                  </div>
                  <div
                    style={{
                      fontSize: "20px",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      marginTop: "4px",
                    }}
                  >
                    {banner.subtitle}
                  </div>
                  <button
                    style={{
                      marginTop: "12px",
                      padding: "6px 16px",
                      borderRadius: "20px",
                      background: "rgba(255,255,255,0.25)",
                      color: "#FFFFFF",
                      fontSize: "13px",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    立即查看 →
                  </button>
                </div>
                <span style={{ fontSize: "64px" }}>{banner.emoji}</span>
              </div>
            </div>
          ))}
          {/* Dots */}
          <div
            className="absolute flex gap-1"
            style={{ bottom: "10px", left: "50%", transform: "translateX(-50%)" }}
          >
            {banners.map((_, idx) => (
              <div
                key={idx}
                onClick={() => setBannerIndex(idx)}
                style={{
                  width: idx === bannerIndex ? "20px" : "6px",
                  height: "6px",
                  borderRadius: "3px",
                  background: "rgba(255,255,255,0.9)",
                  opacity: idx === bannerIndex ? 1 : 0.5,
                  transition: "all 0.3s",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Learning Progress */}
      <div
        className="mx-4 mt-3 bg-white"
        style={{ borderRadius: "16px", padding: "16px", border: "1px solid #E5E5E5" }}
      >
        <div className="flex items-center justify-between mb-3">
          <span style={{ fontSize: "16px", fontWeight: 600, color: "#1A1A1A" }}>
            我的学习进度
          </span>
          <button
            onClick={() => navigate("/lesson/2")}
            className="flex items-center justify-center"
            style={{
              padding: "8px 16px",
              borderRadius: "12px",
              background: "#4A90E2",
              color: "#FFFFFF",
              fontSize: "14px",
              fontWeight: 600,
              border: "none",
              cursor: "pointer",
            }}
          >
            继续学习
          </button>
        </div>
        <div style={{ fontSize: "13px", color: "#666666", marginBottom: "8px" }}>
          已完成 12/63 课时
        </div>
        <div
          style={{
            height: "12px",
            borderRadius: "6px",
            background: "#F5F7FA",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: "19%",
              borderRadius: "6px",
              background: "linear-gradient(90deg, #4A90E2, #6AAEE8)",
              transition: "width 0.5s",
            }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span style={{ fontSize: "12px", color: "#999" }}>19% 已完成</span>
          <span style={{ fontSize: "12px", color: "#999" }}>63 课时</span>
        </div>
      </div>

      {/* Quick Features */}
      <div className="px-4 mt-4">
        <div className="flex items-center justify-between mb-3">
          <span style={{ fontSize: "16px", fontWeight: 600, color: "#1A1A1A" }}>
            快捷功能入口
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {quickFeatures.map((feature) => (
            <button
              key={feature.id}
              className="flex flex-col items-center justify-center"
              style={{
                background: "#FFFFFF",
                borderRadius: "12px",
                padding: "16px 8px",
                border: "1px solid #E5E5E5",
                cursor: "pointer",
                aspectRatio: "1",
              }}
              onClick={() => navigate("/main/learn")}
            >
              <span style={{ fontSize: "28px", marginBottom: "6px" }}>{feature.emoji}</span>
              <span style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 500 }}>
                {feature.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Animations */}
      <div className="px-4 mt-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <span style={{ fontSize: "16px", fontWeight: 600, color: "#1A1A1A" }}>
            趣味拼音动画
          </span>
          <button className="flex items-center gap-1" style={{ color: "#4A90E2", fontSize: "13px" }}>
            更多
            <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollSnapType: "x mandatory" }}>
          {animations.map((anim) => (
            <div
              key={anim.id}
              className="flex-shrink-0"
              style={{ width: "160px", scrollSnapAlign: "start" }}
            >
              <div
                className="relative overflow-hidden"
                style={{ borderRadius: "12px", height: "100px" }}
              >
                <ImageWithFallback
                  src={anim.img}
                  alt={anim.title}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ background: "rgba(0,0,0,0.2)" }}
                >
                  <PlayCircle size={32} color="white" />
                </div>
                <div
                  className="absolute"
                  style={{
                    bottom: "6px",
                    right: "6px",
                    background: "rgba(0,0,0,0.6)",
                    color: "#fff",
                    fontSize: "11px",
                    padding: "2px 6px",
                    borderRadius: "4px",
                  }}
                >
                  {anim.duration}
                </div>
              </div>
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: 500,
                  color: "#1A1A1A",
                  marginTop: "6px",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {anim.title}
              </p>
              <p style={{ fontSize: "12px", color: "#999", marginTop: "2px" }}>
                {anim.views}次观看
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
