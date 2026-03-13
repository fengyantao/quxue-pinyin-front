import { useNavigate, useParams } from "react-router";
import { useState, useRef } from "react";
import { ChevronLeft, Settings, Play, Pause, Volume2, Maximize2, Mic, RotateCcw, Check, X } from "lucide-react";

const tabs = ["跟读测评", "书写练习", "随堂小练"];

const pinyinData: Record<string, {
  char: string;
  pinyin: string;
  tones: string;
  rhyme: string;
  color: string;
  bg: string;
}> = {
  "1": { char: "a", pinyin: "a", tones: "ā á ǎ à", rhyme: "张大嘴巴 a a a", color: "#4A90E2", bg: "#EEF4FD" },
  "2": { char: "o", pinyin: "o", tones: "ō ó ǒ ò", rhyme: "公鸡一叫 o o o", color: "#FF9500", bg: "#FFF4E6" },
  "3": { char: "e", pinyin: "e", tones: "ē é ě è", rhyme: "白鹅戏水 e e e", color: "#50C878", bg: "#E8F9EF" },
};

const quizQuestions = [
  {
    q: "下面哪个是声母 b 的正确发音？",
    options: ["bō", "pō", "mō", "fō"],
    answer: 0,
  },
  {
    q: "韵母 ü 上面的两点在什么情况下可以省略？",
    options: ["和 j q x 拼合时", "和 b p m f 拼合时", "任何时候", "永远不能省略"],
    answer: 0,
  },
  {
    q: "下列哪个拼音的声调是第三声（上声）？",
    options: ["mā", "máo", "mǎ", "mà"],
    answer: 2,
  },
];

export function LessonDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const data = pinyinData[id || "1"] || pinyinData["1"];

  const [activeTab, setActiveTab] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDone, setRecordingDone] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [step, setStep] = useState(1);
  const totalSteps = 5;
  const [showComplete, setShowComplete] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<"correct" | "wrong" | null>(null);

  // Canvas ref for writing
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const lastPos = useRef<{ x: number; y: number } | null>(null);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    lastPos.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current || !lastPos.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.beginPath();
    ctx.strokeStyle = data.color;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    lastPos.current = { x, y };
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    lastPos.current = null;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      setRecordingDone(true);
      const randomScore = Math.floor(Math.random() * 3) + 3;
      setScore(randomScore);
    } else {
      setIsRecording(true);
      setRecordingDone(false);
      setScore(null);
    }
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep((s) => s + 1);
    } else {
      setShowComplete(true);
    }
  };

  const handleQuizOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === quizQuestions[quizIndex].answer) {
      setQuizFeedback("correct");
    } else {
      setQuizFeedback("wrong");
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex < quizQuestions.length - 1) {
      setQuizIndex((i) => i + 1);
      setSelectedOption(null);
      setQuizFeedback(null);
    } else {
      setQuizIndex(0);
      setSelectedOption(null);
      setQuizFeedback(null);
    }
  };

  if (showComplete) {
    return (
      <div
        className="mx-auto flex flex-col items-center justify-center"
        style={{ width: "390px", height: "100dvh", background: "#F5F7FA" }}
      >
        <div
          className="bg-white flex flex-col items-center"
          style={{ borderRadius: "24px", padding: "40px 32px", margin: "24px", width: "calc(100% - 48px)" }}
        >
          <span style={{ fontSize: "64px", marginBottom: "16px" }}>🎉</span>
          <h2 style={{ fontSize: "24px", fontWeight: 700, color: "#1A1A1A", marginBottom: "8px" }}>
            本课完成！
          </h2>
          <p style={{ fontSize: "15px", color: "#666", marginBottom: "24px" }}>
            你已掌握拼音 {data.tones}，已自动解锁下一课时！
          </p>
          <div className="flex gap-2 mb-6">
            {[1, 2, 3].map((i) => (
              <span key={i} style={{ fontSize: "32px" }}>⭐</span>
            ))}
          </div>
          <div className="flex gap-2 w-full">
            <button
              onClick={() => navigate("/main/learn")}
              style={{
                flex: 1,
                height: "48px",
                borderRadius: "12px",
                background: "#F5F7FA",
                color: "#4A90E2",
                fontSize: "15px",
                fontWeight: 600,
                border: "2px solid #4A90E2",
                cursor: "pointer",
              }}
            >
              返回课程
            </button>
            <button
              onClick={() => {
                setShowComplete(false);
                setStep(1);
                navigate("/lesson/" + (parseInt(id || "1") + 1));
              }}
              style={{
                flex: 1,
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
              下一课 →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="mx-auto relative flex flex-col bg-[#F5F7FA]"
      style={{ width: "390px", height: "100dvh", overflow: "hidden" }}
    >
      {/* Top Nav */}
      <div
        className="bg-white flex items-center justify-between px-4 flex-shrink-0"
        style={{ height: "44px", borderBottom: "1px solid #E5E5E5" }}
      >
        <button
          onClick={() => navigate(-1)}
          style={{ width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <ChevronLeft size={24} color="#1A1A1A" />
        </button>
        <span style={{ fontSize: "16px", fontWeight: 600, color: "#1A1A1A" }}>
          第{parseInt(id || "1")}课 单韵母 {data.char}
        </span>
        <button style={{ width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Settings size={20} color="#666" />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto" style={{ paddingBottom: "120px" }}>
        {/* Video Area */}
        <div className="px-4 pt-3">
          <div
            className="relative overflow-hidden"
            style={{
              borderRadius: "16px",
              height: "200px",
              background: data.bg,
              border: `2px solid ${data.color}30`,
            }}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div
                style={{
                  fontSize: "72px",
                  fontWeight: 800,
                  color: data.color,
                  lineHeight: 1,
                }}
              >
                {data.char}
              </div>
              <div style={{ fontSize: "24px", color: data.color, marginTop: "8px", letterSpacing: "8px" }}>
                {data.tones}
              </div>
              <div style={{ fontSize: "14px", color: "#666", marginTop: "8px" }}>
                {data.rhyme}
              </div>
            </div>
            {/* Controls */}
            <div
              className="absolute flex items-center gap-4"
              style={{ bottom: "12px", left: "50%", transform: "translateX(-50%)" }}
            >
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center justify-center rounded-full"
                style={{
                  width: "36px",
                  height: "36px",
                  background: "rgba(255,255,255,0.9)",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                {isPlaying ? <Pause size={16} color={data.color} /> : <Play size={16} color={data.color} />}
              </button>
              <button className="flex items-center justify-center rounded-full"
                style={{ width: "36px", height: "36px", background: "rgba(255,255,255,0.9)", border: "none", cursor: "pointer" }}>
                <Volume2 size={16} color="#666" />
              </button>
              <div style={{ fontSize: "13px", color: "#666", background: "rgba(255,255,255,0.9)", padding: "4px 10px", borderRadius: "12px" }}>
                0.8x
              </div>
              <button className="flex items-center justify-center rounded-full"
                style={{ width: "36px", height: "36px", background: "rgba(255,255,255,0.9)", border: "none", cursor: "pointer" }}>
                <Maximize2 size={14} color="#666" />
              </button>
            </div>
          </div>
        </div>

        {/* Knowledge Card */}
        <div
          className="mx-4 mt-3 bg-white flex items-center"
          style={{ borderRadius: "16px", padding: "16px", border: "1px solid #E5E5E5" }}
        >
          {/* Four-line grid */}
          <div
            className="flex items-center justify-center flex-shrink-0"
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "12px",
              border: "2px solid #E5E5E5",
              background: "#FAFAFA",
              marginRight: "16px",
              position: "relative",
            }}
          >
            {/* Four lines */}
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: `${i * 25}%`,
                  height: "1px",
                  background: i === 0 || i === 3 ? "#CCC" : "#4A90E2",
                  opacity: 0.6,
                }}
              />
            ))}
            <span style={{ fontSize: "36px", fontWeight: 800, color: data.color, position: "relative", zIndex: 1 }}>
              {data.char}
            </span>
          </div>
          <div className="flex-1">
            <div style={{ fontSize: "22px", fontWeight: 700, color: "#1A1A1A", marginBottom: "4px", letterSpacing: "6px" }}>
              {data.tones}
            </div>
            <div style={{ fontSize: "14px", color: "#666666" }}>{data.rhyme}</div>
            <div
              className="flex items-center gap-1 mt-2"
              style={{ fontSize: "12px", color: data.color, fontWeight: 600 }}
            >
              口诀记忆法 💡
            </div>
          </div>
          <button
            style={{
              padding: "8px 14px",
              borderRadius: "12px",
              background: data.color,
              color: "#FFF",
              fontSize: "14px",
              fontWeight: 600,
              border: "none",
              cursor: "pointer",
              alignSelf: "flex-start",
            }}
            onClick={() => setActiveTab(1)}
          >
            跟着写
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 px-4 mt-3">
          {tabs.map((tab, idx) => (
            <button
              key={tab}
              onClick={() => setActiveTab(idx)}
              style={{
                padding: "6px 14px",
                height: "34px",
                borderRadius: "20px",
                background: activeTab === idx ? data.color : "#F5F7FA",
                color: activeTab === idx ? "#FFFFFF" : "#666666",
                fontSize: "14px",
                fontWeight: activeTab === idx ? 600 : 400,
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="px-4 mt-3">
          {/* Tab 0: Recording */}
          {activeTab === 0 && (
            <div
              className="bg-white flex flex-col items-center"
              style={{ borderRadius: "16px", padding: "24px 16px", border: "1px solid #E5E5E5" }}
            >
              {recordingDone && score !== null && (
                <div className="text-center mb-4">
                  <div style={{ fontSize: "16px", fontWeight: 600, color: "#1A1A1A", marginBottom: "4px" }}>
                    发音评分
                  </div>
                  <div className="flex gap-1 justify-center mb-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span key={s} style={{ fontSize: "24px", opacity: s <= score ? 1 : 0.3 }}>⭐</span>
                    ))}
                  </div>
                  <div
                    style={{
                      display: "inline-block",
                      padding: "4px 12px",
                      borderRadius: "20px",
                      background: score >= 4 ? "#E8F9EF" : score >= 3 ? "#FFF4E6" : "#FFF0F0",
                      color: score >= 4 ? "#50C878" : score >= 3 ? "#FF9500" : "#FF3B30",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    {score >= 4 ? "发音标准，棒极了！" : score >= 3 ? "还不错，继续练习！" : "加油，再来一次！"}
                  </div>
                </div>
              )}

              {/* Waveform visualization when recording */}
              {isRecording && (
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={i}
                      style={{
                        width: "4px",
                        height: `${Math.random() * 30 + 10}px`,
                        borderRadius: "2px",
                        background: data.color,
                        animation: "none",
                      }}
                    />
                  ))}
                </div>
              )}

              <div
                style={{
                  fontSize: "15px",
                  color: "#666",
                  marginBottom: "20px",
                  textAlign: "center",
                }}
              >
                {isRecording ? "正在录音中..." : "按住麦克风，跟着读"}
              </div>

              {/* Mic button */}
              <button
                onMouseDown={handleRecording}
                onMouseUp={isRecording ? handleRecording : undefined}
                onTouchStart={handleRecording}
                onTouchEnd={isRecording ? handleRecording : undefined}
                className="flex flex-col items-center justify-center"
                style={{
                  width: "120px",
                  height: "120px",
                  borderRadius: "60px",
                  background: isRecording
                    ? "linear-gradient(135deg, #FF3B30, #FF6B5B)"
                    : `linear-gradient(135deg, ${data.color}, ${data.color}CC)`,
                  border: "none",
                  cursor: "pointer",
                  boxShadow: isRecording
                    ? "0 0 0 12px rgba(255,59,48,0.15)"
                    : `0 0 0 12px ${data.color}20`,
                  transition: "all 0.3s",
                }}
              >
                <Mic size={40} color="white" />
                <span style={{ fontSize: "12px", color: "white", marginTop: "4px", fontWeight: 600 }}>
                  {isRecording ? "松开结束" : "按住录音"}
                </span>
              </button>

              <div style={{ fontSize: "32px", fontWeight: 800, color: data.color, marginTop: "16px" }}>
                {data.char} — {data.tones}
              </div>
            </div>
          )}

          {/* Tab 1: Writing */}
          {activeTab === 1 && (
            <div
              className="bg-white flex flex-col items-center"
              style={{ borderRadius: "16px", padding: "20px 16px", border: "1px solid #E5E5E5" }}
            >
              <div style={{ fontSize: "15px", fontWeight: 600, color: "#1A1A1A", marginBottom: "16px" }}>
                在四线三格中练习书写
              </div>
              {/* Four-line grid canvas */}
              <div
                className="relative"
                style={{
                  width: "320px",
                  height: "200px",
                  border: "2px solid #E5E5E5",
                  borderRadius: "12px",
                  overflow: "hidden",
                  background: "#FAFAFA",
                }}
              >
                {/* Four lines */}
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      top: `${(i / 3) * 100}%`,
                      height: i === 0 || i === 3 ? "2px" : "1.5px",
                      background: i === 0 || i === 3 ? "#CCC" : "#4A90E2",
                      opacity: i === 0 || i === 3 ? 0.5 : 0.35,
                    }}
                  />
                ))}
                {/* Ghost character */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "100px",
                    fontWeight: 800,
                    color: data.color,
                    opacity: 0.06,
                    userSelect: "none",
                  }}
                >
                  {data.char}
                </div>
                <canvas
                  ref={canvasRef}
                  width={320}
                  height={200}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  style={{ position: "absolute", inset: 0, cursor: "crosshair" }}
                />
              </div>
              <div className="flex gap-3 mt-4">
                <button
                  onClick={clearCanvas}
                  className="flex items-center gap-2"
                  style={{
                    padding: "10px 20px",
                    borderRadius: "12px",
                    background: "#F5F7FA",
                    border: "1px solid #E5E5E5",
                    color: "#666",
                    fontSize: "14px",
                    cursor: "pointer",
                  }}
                >
                  <RotateCcw size={14} />
                  重置
                </button>
                <button
                  style={{
                    padding: "10px 24px",
                    borderRadius: "12px",
                    background: data.color,
                    border: "none",
                    color: "#FFF",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                  onClick={() => alert("🎉 写得很棒！")}
                >
                  提交评分
                </button>
              </div>
              <p style={{ fontSize: "13px", color: "#999", marginTop: "12px" }}>
                💡 提示：注意笔顺，先横后竖，先撇后捺
              </p>
            </div>
          )}

          {/* Tab 2: Quiz */}
          {activeTab === 2 && (
            <div
              className="bg-white"
              style={{ borderRadius: "16px", padding: "20px 16px", border: "1px solid #E5E5E5" }}
            >
              <div className="flex justify-between items-center mb-4">
                <span style={{ fontSize: "15px", fontWeight: 600, color: "#1A1A1A" }}>
                  随堂练习
                </span>
                <span style={{ fontSize: "13px", color: "#999" }}>
                  {quizIndex + 1}/{quizQuestions.length}
                </span>
              </div>

              <div
                style={{
                  background: "#F5F7FA",
                  borderRadius: "12px",
                  padding: "16px",
                  marginBottom: "16px",
                }}
              >
                <p style={{ fontSize: "16px", color: "#1A1A1A", lineHeight: "24px" }}>
                  {quizQuestions[quizIndex].q}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                {quizQuestions[quizIndex].options.map((opt, idx) => {
                  let bg = "#F5F7FA";
                  let border = "2px solid #E5E5E5";
                  let textColor = "#1A1A1A";
                  if (selectedOption !== null) {
                    if (idx === quizQuestions[quizIndex].answer) {
                      bg = "#E8F9EF";
                      border = "2px solid #50C878";
                      textColor = "#50C878";
                    } else if (idx === selectedOption && selectedOption !== quizQuestions[quizIndex].answer) {
                      bg = "#FFF0F0";
                      border = "2px solid #FF3B30";
                      textColor = "#FF3B30";
                    }
                  }
                  return (
                    <button
                      key={idx}
                      onClick={() => handleQuizOption(idx)}
                      className="flex items-center"
                      style={{
                        padding: "12px 16px",
                        borderRadius: "12px",
                        background: bg,
                        border,
                        color: textColor,
                        fontSize: "15px",
                        textAlign: "left",
                        cursor: selectedOption !== null ? "default" : "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      <span
                        style={{
                          width: "24px",
                          height: "24px",
                          borderRadius: "50%",
                          background: idx === selectedOption ? (quizFeedback === "correct" ? "#50C878" : "#FF3B30") : "#E5E5E5",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          marginRight: "10px",
                          flexShrink: 0,
                          fontSize: "12px",
                          color: "#FFF",
                          fontWeight: 600,
                        }}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      {opt}
                      {selectedOption !== null && idx === quizQuestions[quizIndex].answer && (
                        <Check size={16} color="#50C878" style={{ marginLeft: "auto" }} />
                      )}
                      {selectedOption === idx && idx !== quizQuestions[quizIndex].answer && (
                        <X size={16} color="#FF3B30" style={{ marginLeft: "auto" }} />
                      )}
                    </button>
                  );
                })}
              </div>

              {quizFeedback && (
                <div
                  className="mt-4 flex items-center justify-between"
                  style={{
                    padding: "12px 16px",
                    borderRadius: "12px",
                    background: quizFeedback === "correct" ? "#E8F9EF" : "#FFF0F0",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: "15px",
                        fontWeight: 700,
                        color: quizFeedback === "correct" ? "#50C878" : "#FF3B30",
                        marginBottom: "2px",
                      }}
                    >
                      {quizFeedback === "correct" ? "✅ 回答正确！" : "❌ 回答错误"}
                    </div>
                    <div style={{ fontSize: "13px", color: "#666" }}>
                      {quizFeedback === "correct"
                        ? "太棒了，继续保持！"
                        : `正确答案是：${quizQuestions[quizIndex].options[quizQuestions[quizIndex].answer]}`}
                    </div>
                  </div>
                  <button
                    onClick={handleNextQuestion}
                    style={{
                      padding: "8px 16px",
                      borderRadius: "10px",
                      background: quizFeedback === "correct" ? "#50C878" : "#4A90E2",
                      color: "#FFF",
                      fontSize: "14px",
                      fontWeight: 600,
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    下一题
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div
        className="absolute left-0 right-0 bg-white flex items-center justify-between px-4"
        style={{ bottom: 0, height: "72px", borderTop: "1px solid #E5E5E5" }}
      >
        <div>
          <span style={{ fontSize: "14px", color: "#666" }}>进度：</span>
          <span style={{ fontSize: "14px", fontWeight: 700, color: data.color }}>
            {step}/{totalSteps}
          </span>
          <span style={{ fontSize: "13px", color: "#999" }}> 环节</span>
          <div className="flex gap-1 mt-1">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: "28px",
                  height: "4px",
                  borderRadius: "2px",
                  background: i < step ? data.color : "#E5E5E5",
                  transition: "background 0.3s",
                }}
              />
            ))}
          </div>
        </div>
        <button
          onClick={handleNext}
          style={{
            padding: "12px 24px",
            borderRadius: "12px",
            background: data.color,
            color: "#FFF",
            fontSize: "15px",
            fontWeight: 700,
            border: "none",
            cursor: "pointer",
            boxShadow: `0 4px 12px ${data.color}40`,
          }}
        >
          {step >= totalSteps ? "完成本课 🎉" : "下一个 →"}
        </button>
      </div>
    </div>
  );
}