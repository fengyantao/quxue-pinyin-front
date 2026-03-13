import { useNavigate } from "react-router";
import { useState } from "react";
import { Settings, ChevronRight, Shield, Clock, Eye, FileText, BookOpen, User, HelpCircle, LogOut } from "lucide-react";

const stats = [
  { label: "累计学习", value: "328", unit: "分钟", color: "#4A90E2", emoji: "⏱️" },
  { label: "课程完成率", value: "42", unit: "%", color: "#FF9500", emoji: "📊" },
  { label: "练习正确率", value: "89", unit: "%", color: "#50C878", emoji: "✅" },
  { label: "连续打卡", value: "12", unit: "天", color: "#9B59B6", emoji: "🔥" },
];

const settingItems = [
  {
    icon: Clock,
    label: "学习时长管控",
    desc: "每日30分钟",
    color: "#4A90E2",
    badge: null,
  },
  {
    icon: Eye,
    label: "护眼模式",
    desc: "蓝光过滤 + 定时休息",
    color: "#50C878",
    badge: "已开启",
  },
  {
    icon: FileText,
    label: "学习报告",
    desc: "周/月学习详情",
    color: "#FF9500",
    badge: "新",
  },
  {
    icon: BookOpen,
    label: "内容管理",
    desc: "难度设置 + 学习计划",
    color: "#9B59B6",
    badge: null,
  },
  {
    icon: User,
    label: "账号管理",
    desc: "孩子信息 + 手机号",
    color: "#FF9500",
    badge: null,
  },
  {
    icon: HelpCircle,
    label: "帮助与反馈",
    desc: "常见问题 + 意见反馈",
    color: "#666666",
    badge: null,
  },
];

const weeklyData = [
  { day: "周一", minutes: 20 },
  { day: "周二", minutes: 35 },
  { day: "周三", minutes: 15 },
  { day: "周四", minutes: 40 },
  { day: "周五", minutes: 30 },
  { day: "周六", minutes: 45 },
  { day: "周日", minutes: 25 },
];
const maxMinutes = Math.max(...weeklyData.map((d) => d.minutes));

export function ParentCenterPage() {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showVerification, setShowVerification] = useState(false);
  const [inputCode, setInputCode] = useState("");
  const [verified, setVerified] = useState(true);

  const handleVerify = () => {
    if (inputCode === "1234") {
      setVerified(true);
      setShowVerification(false);
    }
  };

  return (
    <div className="bg-[#F5F7FA] min-h-full relative pb-6">
      {/* Top Nav */}
      <div
        className="bg-white flex items-center justify-between px-4 sticky top-0 z-50"
        style={{ height: "44px", borderBottom: "1px solid #E5E5E5" }}
      >
        <span style={{ fontSize: "20px", fontWeight: 700, color: "#1A1A1A" }}>家长中心</span>
        <button style={{ width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Settings size={20} color="#666666" />
        </button>
      </div>

      {/* Verification Banner */}
      <div
        className="mx-4 mt-3 flex items-center gap-2"
        style={{
          background: verified ? "#E8F9EF" : "#FFF4E6",
          borderRadius: "10px",
          padding: "10px 14px",
          border: `1px solid ${verified ? "#50C87840" : "#FF950040"}`,
        }}
      >
        <Shield size={16} color={verified ? "#50C878" : "#FF9500"} />
        <span style={{ fontSize: "14px", fontWeight: 500, color: verified ? "#50C878" : "#FF9500" }}>
          {verified ? "家长验证已通过 · 您正在家长模式下" : "请先完成家长身份验证"}
        </span>
        {!verified && (
          <button
            onClick={() => setShowVerification(true)}
            style={{
              marginLeft: "auto",
              fontSize: "13px",
              color: "#FF9500",
              fontWeight: 600,
              border: "none",
              background: "none",
              cursor: "pointer",
            }}
          >
            去验证
          </button>
        )}
      </div>

      {/* Child Avatar */}
      <div
        className="mx-4 mt-3 bg-white flex items-center"
        style={{ borderRadius: "16px", padding: "16px", border: "1px solid #E5E5E5" }}
      >
        <div
          className="flex items-center justify-center flex-shrink-0"
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #4A90E2, #6AAEE8)",
            marginRight: "14px",
          }}
        >
          <span style={{ fontSize: "28px" }}>🐼</span>
        </div>
        <div className="flex-1">
          <div style={{ fontSize: "18px", fontWeight: 700, color: "#1A1A1A" }}>小明</div>
          <div style={{ fontSize: "13px", color: "#666666" }}>小学一年级 · 学习第12天</div>
          <div className="flex gap-1 mt-1">
            {["声母学习中", "7天连续"].map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: "11px",
                  padding: "2px 8px",
                  borderRadius: "10px",
                  background: "#EEF4FD",
                  color: "#4A90E2",
                  fontWeight: 600,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <button style={{ color: "#666" }}>
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="px-4 mt-3">
        <div style={{ fontSize: "15px", fontWeight: 600, color: "#1A1A1A", marginBottom: "10px" }}>
          学习数据看板
        </div>
        <div className="grid grid-cols-2 gap-2">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white flex flex-col"
              style={{ borderRadius: "14px", padding: "14px", border: "1px solid #E5E5E5", cursor: "pointer" }}
            >
              <div className="flex items-center justify-between mb-2">
                <span style={{ fontSize: "13px", color: "#666666" }}>{stat.label}</span>
                <span style={{ fontSize: "18px" }}>{stat.emoji}</span>
              </div>
              <div className="flex items-end gap-1">
                <span style={{ fontSize: "28px", fontWeight: 800, color: stat.color }}>
                  {stat.value}
                </span>
                <span style={{ fontSize: "14px", color: "#999", marginBottom: "3px" }}>{stat.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Chart */}
      <div
        className="mx-4 mt-3 bg-white"
        style={{ borderRadius: "16px", padding: "16px", border: "1px solid #E5E5E5" }}
      >
        <div style={{ fontSize: "15px", fontWeight: 600, color: "#1A1A1A", marginBottom: "14px" }}>
          本周学习趋势
        </div>
        <div className="flex items-end justify-between gap-1" style={{ height: "80px" }}>
          {weeklyData.map((d) => (
            <div key={d.day} className="flex flex-col items-center gap-1" style={{ flex: 1 }}>
              <div
                style={{
                  width: "100%",
                  height: `${(d.minutes / maxMinutes) * 68}px`,
                  borderRadius: "4px 4px 0 0",
                  background:
                    d.day === "周六"
                      ? "linear-gradient(to top, #4A90E2, #6AAEE8)"
                      : "linear-gradient(to top, #4A90E220, #4A90E240)",
                  transition: "height 0.5s",
                  minHeight: "4px",
                }}
              />
              <span style={{ fontSize: "11px", color: "#999" }}>{d.day.replace("周", "")}</span>
            </div>
          ))}
        </div>
        <div
          className="flex items-center gap-2 mt-3"
          style={{ padding: "8px 12px", background: "#F5F7FA", borderRadius: "8px" }}
        >
          <span style={{ fontSize: "13px", color: "#666" }}>本周累计：</span>
          <span style={{ fontSize: "15px", fontWeight: 700, color: "#4A90E2" }}>210分钟</span>
          <span style={{ fontSize: "12px", color: "#50C878", marginLeft: "auto" }}>↑ 比上周多18%</span>
        </div>
      </div>

      {/* Settings List */}
      <div className="px-4 mt-3">
        <div style={{ fontSize: "15px", fontWeight: 600, color: "#1A1A1A", marginBottom: "10px" }}>
          功能设置
        </div>
        <div
          className="bg-white overflow-hidden"
          style={{ borderRadius: "16px", border: "1px solid #E5E5E5" }}
        >
          {settingItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-center px-4 cursor-pointer"
                style={{
                  height: "60px",
                  borderBottom: idx < settingItems.length - 1 ? "1px solid #F5F7FA" : "none",
                }}
              >
                <div
                  className="flex items-center justify-center flex-shrink-0"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    background: item.color + "15",
                    marginRight: "12px",
                  }}
                >
                  <Icon size={18} color={item.color} />
                </div>
                <div className="flex-1">
                  <div style={{ fontSize: "15px", color: "#1A1A1A", fontWeight: 500 }}>{item.label}</div>
                  <div style={{ fontSize: "12px", color: "#999" }}>{item.desc}</div>
                </div>
                {item.badge && (
                  <span
                    style={{
                      fontSize: "11px",
                      padding: "2px 8px",
                      borderRadius: "10px",
                      background: item.badge === "新" ? "#FF3B30" : "#E8F9EF",
                      color: item.badge === "新" ? "#FFF" : "#50C878",
                      fontWeight: 600,
                      marginRight: "8px",
                    }}
                  >
                    {item.badge}
                  </span>
                )}
                <ChevronRight size={16} color="#CCC" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Logout Button */}
      <div className="px-4 mt-4">
        <button
          onClick={() => setShowLogoutModal(true)}
          className="flex items-center justify-center gap-2 w-full"
          style={{
            height: "52px",
            borderRadius: "14px",
            background: "#FFFFFF",
            border: "2px solid #FF3B30",
            color: "#FF3B30",
            fontSize: "16px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          <LogOut size={18} />
          退出登录
        </button>
      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div
          className="fixed inset-0 flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.5)", zIndex: 999 }}
          onClick={() => setShowLogoutModal(false)}
        >
          <div
            className="bg-white flex flex-col items-center"
            style={{ width: "300px", borderRadius: "20px", padding: "32px 24px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <span style={{ fontSize: "40px", marginBottom: "12px" }}>👋</span>
            <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#1A1A1A", marginBottom: "8px" }}>
              确认退出登录？
            </h3>
            <p style={{ fontSize: "14px", color: "#666", textAlign: "center", marginBottom: "24px" }}>
              退出后，学习记录将保留，下次登录可继续
            </p>
            <div className="flex gap-3 w-full">
              <button
                onClick={() => setShowLogoutModal(false)}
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
                  setShowLogoutModal(false);
                  navigate("/");
                }}
                style={{
                  flex: 1,
                  height: "48px",
                  borderRadius: "12px",
                  background: "#FF3B30",
                  color: "#FFF",
                  fontSize: "15px",
                  fontWeight: 700,
                  border: "none",
                  cursor: "pointer",
                }}
              >
                确认退出
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Verification Modal */}
      {showVerification && (
        <div
          className="fixed inset-0 flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.5)", zIndex: 999 }}
          onClick={() => setShowVerification(false)}
        >
          <div
            className="bg-white flex flex-col items-center"
            style={{ width: "300px", borderRadius: "20px", padding: "32px 24px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <Shield size={40} color="#4A90E2" style={{ marginBottom: "12px" }} />
            <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#1A1A1A", marginBottom: "8px" }}>
              家长身份验证
            </h3>
            <p style={{ fontSize: "14px", color: "#666", marginBottom: "20px", textAlign: "center" }}>
              请输入4位验证码（演示：1234）
            </p>
            <input
              type="number"
              maxLength={4}
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value.slice(0, 4))}
              style={{
                width: "100%",
                height: "52px",
                borderRadius: "12px",
                border: "2px solid #E5E5E5",
                textAlign: "center",
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "12px",
                marginBottom: "16px",
                outline: "none",
              }}
              placeholder="····"
            />
            <button
              onClick={handleVerify}
              style={{
                width: "100%",
                height: "48px",
                borderRadius: "12px",
                background: "#4A90E2",
                color: "#FFF",
                fontSize: "16px",
                fontWeight: 700,
                border: "none",
                cursor: "pointer",
              }}
            >
              验证
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
