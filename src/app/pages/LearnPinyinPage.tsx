import { useNavigate } from "react-router";
import { useState } from "react";
import { Search, Lock, CheckCircle, Target, ChevronDown, ChevronRight } from "lucide-react";

const categories = ["全部", "声母", "单韵母", "复韵母", "鼻韵母", "整体认读"];

const units = [
  {
    id: 1,
    title: "第一单元 单韵母家族",
    subtitle: "a o e i u ü",
    goal: "学习目标：认识6个单韵母，掌握四声调",
    unlocked: true,
    expanded: true,
    progress: 1,
    total: 6,
    lessons: [
      { id: 1, title: "第1课 单韵母 a", duration: "5分钟", status: "done" },
      { id: 2, title: "第2课 单韵母 o", duration: "5分钟", status: "current" },
      { id: 3, title: "第3课 单韵母 e", duration: "5分钟", status: "locked" },
      { id: 4, title: "第4课 单韵母 i u", duration: "5分钟", status: "locked" },
      { id: 5, title: "第5课 单韵母 ü", duration: "5分钟", status: "locked" },
      { id: 6, title: "第6课 四声调练习", duration: "8分钟", status: "locked" },
    ],
  },
  {
    id: 2,
    title: "第二单元 声母大本营",
    subtitle: "b p m f",
    goal: "学习目标：掌握声母发音，两拼法",
    unlocked: false,
    expanded: false,
    progress: 0,
    total: 8,
    lessons: [
      { id: 7, title: "第1课 声母 b", duration: "5分钟", status: "locked" },
      { id: 8, title: "第2课 声母 p", duration: "5分钟", status: "locked" },
      { id: 9, title: "第3课 声母 m f", duration: "5分钟", status: "locked" },
    ],
  },
  {
    id: 3,
    title: "第三单元 声母进阶",
    subtitle: "d t n l g k h",
    goal: "学习目标：掌握7个声母，三拼法入门",
    unlocked: false,
    expanded: false,
    progress: 0,
    total: 8,
    lessons: [],
  },
  {
    id: 4,
    title: "第四单元 复韵母家族",
    subtitle: "ai ei ui ao ou iu ie üe",
    goal: "学习目标：认识复韵母，掌握拼读规则",
    unlocked: false,
    expanded: false,
    progress: 0,
    total: 10,
    lessons: [],
  },
  {
    id: 5,
    title: "第五单元 鼻韵母王国",
    subtitle: "an en in un ün ang eng ing ong",
    goal: "学习目标：掌握前后鼻音区分",
    unlocked: false,
    expanded: false,
    progress: 0,
    total: 8,
    lessons: [],
  },
];

export function LearnPinyinPage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("全部");
  const [expandedUnits, setExpandedUnits] = useState<number[]>([1]);
  const [showLockedModal, setShowLockedModal] = useState(false);

  const toggleUnit = (unitId: number, unlocked: boolean) => {
    if (!unlocked) {
      setShowLockedModal(true);
      return;
    }
    setExpandedUnits((prev) =>
      prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId]
    );
  };

  const handleLessonClick = (lessonId: number, status: string, unitUnlocked: boolean) => {
    if (!unitUnlocked || status === "locked") {
      setShowLockedModal(true);
      return;
    }
    navigate(`/lesson/${lessonId}`);
  };

  return (
    <div className="bg-[#F5F7FA] min-h-full relative">
      {/* Top Nav */}
      <div
        className="bg-white flex items-center justify-between px-4 sticky top-0 z-50"
        style={{ height: "44px", borderBottom: "1px solid #E5E5E5" }}
      >
        <span style={{ fontSize: "20px", fontWeight: 700, color: "#1A1A1A" }}>学拼音</span>
        <button style={{ color: "#666" }}>
          <Search size={20} />
        </button>
      </div>

      {/* Category Tabs */}
      <div
        className="bg-white sticky z-40"
        style={{ top: "44px", borderBottom: "1px solid #E5E5E5" }}
      >
        <div
          className="flex gap-2 overflow-x-auto py-3 px-4"
          style={{ scrollbarWidth: "none" }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="flex-shrink-0 flex items-center justify-center"
              style={{
                padding: "4px 14px",
                height: "32px",
                borderRadius: "20px",
                background: activeCategory === cat ? "#4A90E2" : "#F5F7FA",
                color: activeCategory === cat ? "#FFFFFF" : "#666666",
                fontSize: "14px",
                fontWeight: activeCategory === cat ? 600 : 400,
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Units List */}
      <div className="px-4 py-4 flex flex-col gap-4 pb-6">
        {units.map((unit) => {
          const isExpanded = expandedUnits.includes(unit.id);
          return (
            <div
              key={unit.id}
              style={{
                background: "#FFFFFF",
                borderRadius: "16px",
                border: "1px solid #E5E5E5",
                overflow: "hidden",
                opacity: unit.unlocked ? 1 : 0.85,
              }}
            >
              {/* Unit Header */}
              <div
                className="flex items-start p-4 cursor-pointer"
                onClick={() => toggleUnit(unit.id, unit.unlocked)}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {!unit.unlocked && <Lock size={14} color="#FF3B30" />}
                    <span
                      style={{
                        fontSize: "16px",
                        fontWeight: 700,
                        color: unit.unlocked ? "#1A1A1A" : "#999",
                      }}
                    >
                      {unit.title}
                    </span>
                  </div>
                  <div
                    className="flex items-center gap-2 mb-2"
                    style={{
                      background: unit.unlocked ? "#EEF4FD" : "#F5F7FA",
                      borderRadius: "8px",
                      padding: "4px 10px",
                      display: "inline-flex",
                    }}
                  >
                    <span style={{ fontSize: "16px", fontWeight: 700, color: "#4A90E2", letterSpacing: "3px" }}>
                      {unit.subtitle}
                    </span>
                  </div>
                  <p style={{ fontSize: "13px", color: "#666666" }}>{unit.goal}</p>

                  {unit.unlocked && (
                    <div className="mt-3">
                      <div className="flex justify-between mb-1">
                        <span style={{ fontSize: "12px", color: "#999" }}>
                          {unit.progress}/{unit.total} 课时完成
                        </span>
                        <span style={{ fontSize: "12px", color: "#4A90E2", fontWeight: 600 }}>
                          {Math.round((unit.progress / unit.total) * 100)}%
                        </span>
                      </div>
                      <div
                        style={{
                          height: "8px",
                          borderRadius: "4px",
                          background: "#F5F7FA",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${(unit.progress / unit.total) * 100}%`,
                            borderRadius: "4px",
                            background: "#4A90E2",
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {!unit.unlocked && (
                    <div
                      className="flex items-center gap-1 mt-2"
                      style={{ color: "#FF3B30", fontSize: "13px" }}
                    >
                      <Lock size={12} />
                      未解锁，完成上一单元即可开启
                    </div>
                  )}
                </div>
                <div style={{ marginLeft: "8px", marginTop: "2px" }}>
                  {unit.unlocked ? (
                    isExpanded ? (
                      <ChevronDown size={18} color="#666" />
                    ) : (
                      <ChevronRight size={18} color="#666" />
                    )
                  ) : (
                    <Lock size={16} color="#CCC" />
                  )}
                </div>
              </div>

              {/* Lessons List */}
              {isExpanded && unit.unlocked && unit.lessons.length > 0 && (
                <div style={{ borderTop: "1px solid #F5F7FA" }}>
                  {unit.lessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      className="flex items-center px-4 py-3 cursor-pointer"
                      style={{
                        borderBottom: "1px solid #F5F7FA",
                        background: lesson.status === "current" ? "#F0F7FF" : "transparent",
                      }}
                      onClick={() =>
                        handleLessonClick(lesson.id, lesson.status, unit.unlocked)
                      }
                    >
                      <div
                        className="flex items-center justify-center flex-shrink-0"
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          background:
                            lesson.status === "done"
                              ? "#E8F9EF"
                              : lesson.status === "current"
                              ? "#EEF4FD"
                              : "#F5F7FA",
                          marginRight: "12px",
                        }}
                      >
                        {lesson.status === "done" ? (
                          <CheckCircle size={16} color="#50C878" />
                        ) : lesson.status === "current" ? (
                          <Target size={16} color="#4A90E2" />
                        ) : (
                          <Lock size={14} color="#CCC" />
                        )}
                      </div>
                      <div className="flex-1">
                        <span
                          style={{
                            fontSize: "14px",
                            fontWeight: lesson.status === "current" ? 600 : 400,
                            color:
                              lesson.status === "locked"
                                ? "#BBBBBB"
                                : lesson.status === "current"
                                ? "#4A90E2"
                                : "#1A1A1A",
                          }}
                        >
                          {lesson.title}
                        </span>
                      </div>
                      <span style={{ fontSize: "12px", color: "#999" }}>{lesson.duration}</span>
                      {lesson.status === "current" && (
                        <div
                          className="ml-2"
                          style={{
                            background: "#4A90E2",
                            color: "#FFF",
                            fontSize: "11px",
                            padding: "2px 8px",
                            borderRadius: "10px",
                          }}
                        >
                          进行中
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Locked Modal */}
      {showLockedModal && (
        <div
          className="fixed inset-0 flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.5)", zIndex: 999 }}
          onClick={() => setShowLockedModal(false)}
        >
          <div
            className="bg-white flex flex-col items-center"
            style={{
              width: "280px",
              borderRadius: "20px",
              padding: "32px 24px",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <span style={{ fontSize: "48px", marginBottom: "12px" }}>🔒</span>
            <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#1A1A1A", marginBottom: "8px" }}>
              课程未解锁
            </h3>
            <p style={{ fontSize: "14px", color: "#666", textAlign: "center", marginBottom: "20px" }}>
              完成前置课程，即可解锁本课时
            </p>
            <button
              onClick={() => setShowLockedModal(false)}
              style={{
                width: "100%",
                height: "48px",
                borderRadius: "12px",
                background: "#4A90E2",
                color: "#FFF",
                fontSize: "15px",
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
              }}
            >
              继续学习已解锁课程
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
