import React, { useState, useEffect, useRef } from "react";

// === ĐỊNH NGHĨA NGÂN HÀNG PHƯƠNG TRÌNH HÓA HỌC ===
interface ChemicalSubstance {
  formula: string;
  atoms: { [atom: string]: number };
}

interface ChemicalEquation {
  id: string;
  difficulty: "easy" | "medium" | "hard";
  reactants: ChemicalSubstance[];
  products: ChemicalSubstance[];
  correctCoefficients: number[];
  displayName: string;
}

const EQUATIONS_BANK: ChemicalEquation[] = [
  {
    id: "eq1",
    difficulty: "easy",
    reactants: [
      { formula: "P", atoms: { P: 1 } },
      { formula: "O₂", atoms: { O: 2 } }
    ],
    products: [
      { formula: "P₂O₅", atoms: { P: 2, O: 5 } }
    ],
    correctCoefficients: [4, 5, 2],
    displayName: "Phản ứng đốt cháy Photpho đỏ"
  },
  {
    id: "eq2",
    difficulty: "easy",
    reactants: [
      { formula: "Al", atoms: { Al: 1 } },
      { formula: "HCl", atoms: { H: 1, Cl: 1 } }
    ],
    products: [
      { formula: "AlCl₃", atoms: { Al: 1, Cl: 3 } },
      { formula: "H₂", atoms: { H: 2 } }
    ],
    correctCoefficients: [2, 6, 2, 3],
    displayName: "Nhôm tác dụng với Axit Clohiđric"
  },
  {
    id: "eq3",
    difficulty: "easy",
    reactants: [
      { formula: "Fe₂O₃", atoms: { Fe: 2, O: 3 } },
      { formula: "H₂", atoms: { H: 2 } }
    ],
    products: [
      { formula: "Fe", atoms: { Fe: 1 } },
      { formula: "H₂O", atoms: { H: 2, O: 1 } }
    ],
    correctCoefficients: [1, 3, 2, 3],
    displayName: "Khử Sắt(III) oxit bằng khí Hiđro"
  },
  {
    id: "eq4",
    difficulty: "easy",
    reactants: [
      { formula: "KClO₃", atoms: { K: 1, Cl: 1, O: 3 } }
    ],
    products: [
      { formula: "KCl", atoms: { K: 1, Cl: 1 } },
      { formula: "O₂", atoms: { O: 2 } }
    ],
    correctCoefficients: [2, 2, 3],
    displayName: "Nhiệt phân muối Kali Clorat điều chế Oxi"
  },
  {
    id: "eq5",
    difficulty: "easy",
    reactants: [
      { formula: "Cu(OH)₂", atoms: { Cu: 1, O: 2, H: 2 } },
      { formula: "HCl", atoms: { H: 1, Cl: 1 } }
    ],
    products: [
      { formula: "CuCl₂", atoms: { Cu: 1, Cl: 2 } },
      { formula: "H₂O", atoms: { H: 2, O: 1 } }
    ],
    correctCoefficients: [1, 2, 1, 2],
    displayName: "Đồng(II) hydroxit tan trong axit HCl"
  },
  {
    id: "eq6",
    difficulty: "medium",
    reactants: [
      { formula: "Al", atoms: { Al: 1 } },
      { formula: "H₂SO₄", atoms: { H: 2, S: 1, O: 4 } }
    ],
    products: [
      { formula: "Al₂(SO₄)₃", atoms: { Al: 2, S: 3, O: 12 } },
      { formula: "H₂", atoms: { H: 2 } }
    ],
    correctCoefficients: [2, 3, 1, 3],
    displayName: "Nhôm tác dụng với Axit Sunfuric loãng"
  },
  {
    id: "eq7",
    difficulty: "medium",
    reactants: [
      { formula: "NaOH", atoms: { Na: 1, O: 1, H: 1 } },
      { formula: "Fe₂(SO₄)₃", atoms: { Fe: 2, S: 3, O: 12 } }
    ],
    products: [
      { formula: "Fe(OH)₃", atoms: { Fe: 1, O: 3, H: 3 } },
      { formula: "Na₂SO₄", atoms: { Na: 2, S: 1, O: 4 } }
    ],
    correctCoefficients: [6, 1, 2, 3],
    displayName: "Phản ứng trao đổi tạo kết tủa Sắt(III) hydroxit"
  },
  {
    id: "eq8",
    difficulty: "medium",
    reactants: [
      { formula: "C₂H₄", atoms: { C: 2, H: 4 } },
      { formula: "O₂", atoms: { O: 2 } }
    ],
    products: [
      { formula: "CO₂", atoms: { C: 1, O: 2 } },
      { formula: "H₂O", atoms: { H: 2, O: 1 } }
    ],
    correctCoefficients: [1, 3, 2, 2],
    displayName: "Đốt cháy khí Ethylene"
  },
  {
    id: "eq9",
    difficulty: "hard",
    reactants: [
      { formula: "MnO₂", atoms: { Mn: 1, O: 2 } },
      { formula: "HCl", atoms: { H: 1, Cl: 1 } }
    ],
    products: [
      { formula: "MnCl₂", atoms: { Mn: 1, Cl: 2 } },
      { formula: "Cl₂", atoms: { Cl: 2 } },
      { formula: "H₂O", atoms: { H: 2, O: 1 } }
    ],
    correctCoefficients: [1, 4, 1, 1, 2],
    displayName: "Điều chế khí Clo trong phòng thí nghiệm"
  },
  {
    id: "eq10",
    difficulty: "hard",
    reactants: [
      { formula: "Fe", atoms: { Fe: 1 } },
      { formula: "HNO₃", atoms: { H: 1, N: 1, O: 3 } }
    ],
    products: [
      { formula: "Fe(NO₃)₃", atoms: { Fe: 1, N: 3, O: 9 } },
      { formula: "NO", atoms: { N: 1, O: 1 } },
      { formula: "H₂O", atoms: { H: 2, O: 1 } }
    ],
    correctCoefficients: [1, 4, 1, 1, 2],
    displayName: "Sắt phản ứng oxi hóa khử với Axit Nitric"
  },
  {
    id: "eq11",
    difficulty: "medium",
    reactants: [
      { formula: "C₃H₈", atoms: { C: 3, H: 8 } },
      { formula: "O₂", atoms: { O: 2 } }
    ],
    products: [
      { formula: "CO₂", atoms: { C: 1, O: 2 } },
      { formula: "H₂O", atoms: { H: 2, O: 1 } }
    ],
    correctCoefficients: [1, 5, 3, 4],
    displayName: "Đốt cháy khí Propane"
  },
  {
    id: "eq12",
    difficulty: "hard",
    reactants: [
      { formula: "NH₃", atoms: { N: 1, H: 3 } },
      { formula: "O₂", atoms: { O: 2 } }
    ],
    products: [
      { formula: "NO", atoms: { N: 1, O: 1 } },
      { formula: "H₂O", atoms: { H: 2, O: 1 } }
    ],
    correctCoefficients: [4, 5, 4, 6],
    displayName: "Oxi hóa Amoniac bằng khí Oxi"
  }
];

export default function App() {
  // === TRẠNG THÁI TRÒ CHƠI ===
  const [gameState, setGameState] = useState<"setup" | "playing" | "ended">("setup");
  const [difficultyFilter, setDifficultyFilter] = useState<"all" | "easy" | "medium" | "hard">("all");
  const [questionsCountLimit, setQuestionsCountLimit] = useState<number>(8);
  const [timeLimitSecs, setTimeLimitSecs] = useState<number>(180);
  
  const [activeQuestions, setActiveQuestions] = useState<ChemicalEquation[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userCoeffs, setUserCoeffs] = useState<string[]>([]);
  
  const [timeLeft, setTimeLeft] = useState<number>(180);
  const [score, setScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [attempts, setAttempts] = useState<number>(0);
  const [correctAttempts, setCorrectAttempts] = useState<number>(0);
  
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [shakeTrigger, setShakeTrigger] = useState<boolean>(false);
  const [vfxLevel, setVfxLevel] = useState<"normal" | "beautiful" | "explosion">("beautiful");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const particlesRef = useRef<any[]>([]);

  const currentEquation = activeQuestions[currentIndex] || null;

  // Khởi tạo/Cập nhật các ô nhập hệ số rỗng khi đổi câu hỏi
  useEffect(() => {
    if (currentEquation) {
      const slotsCount = currentEquation.reactants.length + currentEquation.products.length;
      setUserCoeffs(Array(slotsCount).fill(""));
    }
  }, [currentIndex, currentEquation]);

  // Bộ phát âm thanh trực tiếp (Web Audio API)
  const triggerAudioEffect = (type: "correct" | "wrong" | "combo" | "victory") => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;
      if (type === "correct") {
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.exponentialRampToValueAtTime(1046.50, now + 0.15); // C6
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === "wrong") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(160, now);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === "combo") {
        osc.type = "triangle";
        const pitch = 440 + combo * 50;
        osc.frequency.setValueAtTime(pitch, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === "victory") {
        osc.frequency.setValueAtTime(659.25, now); // E5
        osc.frequency.exponentialRampToValueAtTime(1318.51, now + 0.3); // E6
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
        osc.start(now);
        osc.stop(now + 0.6);
      }
    } catch (e) {
      console.warn("Synth Error", e);
    }
  };

  // Khởi chạy vòng quay ván đấu
  const initGameSession = () => {
    // Lọc danh sách câu hỏi theo lựa chọn
    let subset = EQUATIONS_BANK.filter(e => difficultyFilter === "all" || e.difficulty === difficultyFilter);
    // Shuffle câu hỏi
    subset = [...subset].sort(() => Math.random() - 0.5).slice(0, questionsCountLimit);

    if (subset.length === 0) {
      subset = [...EQUATIONS_BANK].slice(0, questionsCountLimit);
    }

    setActiveQuestions(subset);
    setCurrentIndex(0);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setAttempts(0);
    setCorrectAttempts(0);
    setTimeLeft(timeLimitSecs);
    setGameState("playing");
    triggerAudioEffect("victory");
  };

  // Tính toán số lượng nguyên tử Left / Right thời gian thực
  const computeAtomBalance = () => {
    if (!currentEquation) return { atomsList: [], balanced: false };

    const lhsAtoms: { [atom: string]: number } = {};
    const rhsAtoms: { [atom: string]: number } = {};
    const allAtomsSet = new Set<string>();

    // Đếm vế trái (VT)
    currentEquation.reactants.forEach((sub, i) => {
      const factor = parseInt(userCoeffs[i] || "0", 10);
      Object.keys(sub.atoms).forEach(atom => {
        allAtomsSet.add(atom);
        lhsAtoms[atom] = (lhsAtoms[atom] || 0) + sub.atoms[atom] * factor;
      });
    });

    // Đếm vế phải (VP)
    currentEquation.products.forEach((sub, i) => {
      const inputIndex = currentEquation.reactants.length + i;
      const factor = parseInt(userCoeffs[inputIndex] || "0", 10);
      Object.keys(sub.atoms).forEach(atom => {
        allAtomsSet.add(atom);
        rhsAtoms[atom] = (rhsAtoms[atom] || 0) + sub.atoms[atom] * factor;
      });
    });

    const atomsList = Array.from(allAtomsSet).map(atom => {
      const lhs = lhsAtoms[atom] || 0;
      const rhs = rhsAtoms[atom] || 0;
      return { atom, lhs, rhs, match: lhs > 0 && lhs === rhs };
    });

    const isAllInputsFilled = userCoeffs.every(v => v.trim() !== "" && !isNaN(parseInt(v, 10)));
    const balanced = isAllInputsFilled && atomsList.every(a => a.match);

    return { atomsList, balanced };
  };

  const { atomsList, balanced } = computeAtomBalance();

  // Kiểm tra đáp án
  const handleSubmission = () => {
    setAttempts(prev => prev + 1);

    if (balanced) {
      setCorrectAttempts(prev => prev + 1);
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      if (nextCombo > maxCombo) setMaxCombo(nextCombo);

      const pointsEarned = 100 + nextCombo * 50;
      setScore(prev => prev + pointsEarned);
      setTimeLeft(prev => Math.min(prev + 15, timeLimitSecs));
      triggerAudioEffect("correct");

      // Bắn pháo hoa rực rỡ từ Canvas
      triggerFireworksBurst();

      // Tiến tới câu tiếp theo hoặc dừng lại khi hoàn thành tất cả câu hỏi
      if (currentIndex + 1 < activeQuestions.length) {
        setCurrentIndex(prev => prev + 1);
      } else {
        setGameState("ended");
        triggerAudioEffect("victory");
      }
    } else {
      setCombo(0);
      triggerAudioEffect("wrong");
      setShakeTrigger(true);
      setTimeout(() => setShakeTrigger(false), 500);
    }
  };

  // Nút gợi ý (Gợi ý phương án điền đúng của câu hiện hành)
  const triggerHintService = () => {
    if (!currentEquation) return;
    setUserCoeffs(currentEquation.correctCoefficients.map(String));
    triggerAudioEffect("combo");
  };

  // Canvas Sparks Burst
  const triggerFireworksBurst = () => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = rect.width / 2;
    const y = rect.height / 2;

    const count = vfxLevel === "normal" ? 25 : vfxLevel === "beautiful" ? 50 : 100;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 6 + 3;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - 2,
        radius: Math.random() * 4 + 1.5,
        color: `hsl(${Math.random() * 360}, 100%, 60%)`,
        alpha: 1,
        decay: Math.random() * 0.02 + 0.015,
      });
    }
  };

  // Canvas loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Tuyết rơi đêm sao lơ lửng
      if (Math.random() < 0.12) {
        particlesRef.current.push({
          type: "star",
          x: Math.random() * canvas.width,
          y: -10,
          vy: Math.random() * 1.5 + 0.5,
          vx: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 1,
          alpha: Math.random() * 0.5 + 0.5,
        });
      }

      particlesRef.current.forEach((p, index) => {
        if (p.type === "star") {
          p.y += p.vy;
          p.x += p.vx;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
          ctx.fill();

          if (p.y > canvas.height) particlesRef.current.splice(index, 1);
        } else {
          // Sparks nổ pháo hoa
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= p.decay;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.fill();
          ctx.restore();

          if (p.alpha <= 0) particlesRef.current.splice(index, 1);
        }
      });

      animId = requestAnimationFrame(update);
    };

    update();
    return () => cancelAnimationFrame(animId);
  }, [vfxLevel]);

  // Bộ đếm đếm ngược thời gian
  useEffect(() => {
    if (gameState !== "playing") return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setGameState("ended");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameState]);

  // Format công thức hóa học có chỉ số dưới
  const formatSubstance = (formula: string) => {
    return formula.split(/([0-9]+)/).map((segment, index) => {
      if (/[0-9]/.test(segment)) {
        return <sub key={index}>{segment}</sub>;
      }
      return segment;
    });
  };

  const getAccuracyRate = () => {
    return attempts > 0 ? Math.round((correctAttempts / attempts) * 100) : 0;
  };

  const getRankData = () => {
    const rate = getAccuracyRate();
    if (correctAttempts === 0) return { title: "Tập Sự Phòng Lab", icon: "🎒", desc: "Bạn chưa cân bằng hoàn tất phản ứng nào." };
    if (rate <= 40) return { title: "Kỹ Thuật Viên Pha Chế", icon: "🧪", desc: "Kỹ năng căn chỉnh hóa chất của bạn còn tiềm ẩn." };
    if (rate <= 75) return { title: "Hóa Sư Tốc Độ", icon: "⚡", desc: "Tốc độ xử lý khá nhanh, hiệu suất rất tốt!" };
    return { title: "Đại Giả Kim Nguyên Tử", icon: "👑", desc: "Cân bằng chính xác tuyệt đối! Người làm chủ thế giới giả kim!" };
  };

  return (
    <div id="alchemy-root" className={shakeTrigger ? "shaking" : ""}>
      
      {/* INLINE CSS BLOCK - ĐẢM BẢO CHUẨN ĐỒ HỌA NEON, SÁNG RỰC VÀ KHÔNG TRÀN KHUNG */}
      <style>{`
        #alchemy-root {
          --glass: rgba(15, 23, 42, 0.85);
          --neon-cyan: #06b6d4;
          --neon-emerald: #10b981;
          --neon-rose: #f43f5e;
          --dark-cosmos: #030712;
          
          background: var(--dark-cosmos);
          background-image: radial-gradient(circle at 50% 15%, #0c1c3c 0%, #030712 100%);
          color: #f1f5f9;
          font-family: 'Segoe UI', system-ui, sans-serif;
          min-height: 100vh;
          padding: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          overflow-x: hidden;
          box-sizing: border-box;
          position: relative;
        }

        .shaking {
          animation: shake 0.4s ease-in-out;
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-8px); }
          40%, 80% { transform: translateX(8px); }
        }

        /* Glass Panel */
        .glow-box {
          background: var(--glass);
          border: 1px solid rgba(52, 211, 153, 0.15);
          border-radius: 24px;
          backdrop-filter: blur(16px);
          box-shadow: 
            0 25px 50px rgba(0, 0, 0, 0.6),
            inset 0 1px 0 rgba(255, 255, 255, 0.05);
        }

        .main-headline {
          font-size: 36px;
          font-weight: 900;
          letter-spacing: 3px;
          background: linear-gradient(135deg, var(--neon-cyan) 0%, var(--neon-emerald) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 0 25px rgba(6, 182, 212, 0.25);
          margin-bottom: 24px;
          text-align: center;
        }

        /* Responsive Layout Grid */
        .workspace-grid {
          display: grid;
          grid-template-columns: 350px 1fr;
          gap: 30px;
          width: 100%;
          max-width: 1350px;
          z-index: 10;
        }

        @media (max-width: 1024px) {
          .workspace-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Các khối nhập hệ số song hành */
        .formula-line {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 16px;
          font-size: 28px;
          font-weight: 800;
          color: #f8fafc;
          background: rgba(0, 0, 0, 0.45);
          padding: 30px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          box-shadow: inset 0 0 25px rgba(0, 0, 0, 0.85);
          margin-bottom: 24px;
        }

        .coeff-box {
          width: 55px;
          height: 55px;
          background: #020617;
          border: 2.5px solid #334155;
          border-radius: 12px;
          color: #fbbf24;
          text-align: center;
          font-size: 24px;
          font-weight: 900;
          outline: none;
          transition: all 0.2s;
        }

        .coeff-box:focus {
          border-color: var(--neon-cyan);
          box-shadow: 0 0 12px rgba(6, 182, 212, 0.45);
        }

        /* Bảng đối chiếu nguyên tố VT / VP */
        .comparison-board {
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: rgba(15, 23, 42, 0.6);
          padding: 20px;
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .atom-pill {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 16px;
          border-radius: 12px;
          font-size: 15px;
          font-weight: bold;
          transition: background 0.3s;
        }

        .atom-pill.success {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.3);
          color: #34d399;
        }

        .atom-pill.fail {
          background: rgba(244, 63, 94, 0.08);
          border: 1px solid rgba(244, 63, 94, 0.25);
          color: #fb7185;
        }

        .btn-alchemy {
          background: linear-gradient(135deg, var(--neon-cyan) 0%, #0891b2 100%);
          color: #020617;
          border: none;
          padding: 14px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 8px 22px rgba(6, 182, 212, 0.35);
          transition: all 0.2s;
        }

        .btn-alchemy:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(6, 182, 212, 0.5);
        }

        /* Chế độ cài đặt */
        .setup-panel {
          max-width: 620px;
          width: 100%;
          padding: 40px;
          text-align: center;
          margin-top: 40px;
        }

        .ended-panel {
          max-width: 650px;
          width: 100%;
          padding: 40px;
          text-align: center;
          margin-top: 40px;
        }
      `}</style>

      {/* CANVAS CHO TOÀN BỘ CHẠY HIỆU ỨNG TRĂNG SAO & PHÁO HOA */}
      <canvas ref={canvasRef} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 1 }} />

      {/* ================= 1. BẢNG THIẾT LẬP SETUP ================= */}
      {gameState === "setup" && (
        <div className="glow-box setup-panel" style={{ zIndex: 10 }}>
          <span style={{ fontSize: "65px" }}>🧪</span>
          <h1 className="main-headline" style={{ marginTop: "12px" }}>PHÒNG GIẢ KIM CÂN BẰNG</h1>
          <p style={{ color: "#94a3b8", fontSize: "14px", lineHeight: "1.6", marginBottom: "30px" }}>
            Giải quyết các phản ứng hóa học thông qua việc tinh chỉnh hệ số nguyên dương. Hãy hoàn thiện chính xác để thắp sáng phòng thí nghiệm giả kim!
          </p>

          <div style={{ textAlign: "left", display: "flex", flexDirection: "column", gap: "20px", marginBottom: "30px" }}>
            {/* Lọc độ khó */}
            <div>
              <span style={{ fontSize: "12px", fontWeight: "bold", color: "var(--neon-cyan)", display: "block", marginBottom: "8px" }}>MỨC ĐỘ THỬ THÁCH</span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
                {(["all", "easy", "medium", "hard"] as const).map(d => (
                  <button
                    key={d}
                    type="button"
                    style={{
                      padding: "10px",
                      borderRadius: "10px",
                      border: difficultyFilter === d ? "2px solid var(--neon-cyan)" : "1px solid rgba(255,255,255,0.1)",
                      background: difficultyFilter === d ? "rgba(6, 182, 212, 0.15)" : "rgba(0,0,0,0.3)",
                      color: "#fff",
                      cursor: "pointer",
                      fontWeight: "bold",
                      textTransform: "capitalize"
                    }}
                    onClick={() => setDifficultyFilter(d)}
                  >
                    {d === "all" ? "Tất cả" : d}
                  </button>
                ))}
              </div>
            </div>

            {/* Thời gian cấu hình */}
            <div>
              <span style={{ fontSize: "12px", fontWeight: "bold", color: "var(--neon-cyan)", display: "block", marginBottom: "8px" }}>THỜI GIAN GIỚI HẠN</span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
                {[
                  { label: "1 Phút", val: 60 },
                  { label: "3 Phút", val: 180 },
                  { label: "5 Phút", val: 300 }
                ].map(t => (
                  <button
                    key={t.val}
                    type="button"
                    style={{
                      padding: "10px",
                      borderRadius: "10px",
                      border: timeLimitSecs === t.val ? "2px solid var(--neon-cyan)" : "1px solid rgba(255,255,255,0.1)",
                      background: timeLimitSecs === t.val ? "rgba(6, 182, 212, 0.15)" : "rgba(0,0,0,0.3)",
                      color: "#fff",
                      cursor: "pointer",
                      fontWeight: "bold"
                    }}
                    onClick={() => setTimeLimitSecs(t.val)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button type="button" className="btn-alchemy" style={{ width: "100%" }} onClick={initGameSession}>BẮT ĐẦU CHẾ TẠO ⚡</button>
        </div>
      )}

      {/* ================= 2. MÀN CHƠI CHÍNH ================= */}
      {gameState === "playing" && currentEquation && (
        <div className="workspace-grid">
          
          {/* CỘT THÔNG SỐ KHÁI QUÁT TRÁI */}
          <div className="glow-box" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "24px", height: "fit-content" }}>
            <div style={{ textAlign: "center" }}>
              <span style={{ fontSize: "11px", color: "#64748b", fontWeight: "bold" }}>NĂNG LƯỢNG THỜI GIAN</span>
              <div style={{ fontSize: "36px", fontWeight: "950", color: "#fbbf24", margin: "8px 0" }}>
                {Math.floor(timeLeft / 60)}:{timeLeft % 60 < 10 ? "0" : ""}{timeLeft % 60}
              </div>
              <span style={{ fontSize: "12px", color: "var(--neon-emerald)" }}>Tích lũy: {score} Điểm (Combo: x{combo})</span>
            </div>

            {/* Thống kê Atom Trái vs Phải */}
            <div>
              <span style={{ fontSize: "12px", fontWeight: "bold", color: "var(--neon-cyan)", display: "block", marginBottom: "12px" }}>
                ĐỐI CHIẾU NGUYÊN TỬ (VT VS VP)
              </span>
              <div className="comparison-board">
                {atomsList.map(a => (
                  <div key={a.atom} className={`atom-pill ${a.match ? "success" : "fail"}`}>
                    <span>{a.atom}</span>
                    <span style={{ fontSize: "13px" }}>VT: {a.lhs} ── VP: {a.rhs}</span>
                    <span>{a.match ? "✓" : "✗"}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "15px" }}>
              <span style={{ fontSize: "11px", color: "#64748b" }}>Tiến độ câu hỏi: {currentIndex + 1} / {activeQuestions.length}</span>
              <div style={{ background: "#000", height: "8px", borderRadius: "8px", overflow: "hidden", marginTop: "6px" }}>
                <div style={{ height: "100%", background: "linear-gradient(90deg, #10b981, #06b6d4)", width: `${((currentIndex) / activeQuestions.length) * 100}%` }} />
              </div>
            </div>
          </div>

          {/* SÂN KHẤU CHÍNH CÂN BẰNG PHƯƠNG TRÌNH */}
          <div className="glow-box" style={{ padding: "30px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <span style={{ textTransform: "uppercase", fontSize: "12px", background: "rgba(16, 185, 129, 0.15)", color: "var(--neon-emerald)", padding: "4px 10px", borderRadius: "20px", fontWeight: "bold" }}>
                  Độ khó: {currentEquation.difficulty}
                </span>
                <span style={{ fontSize: "14px", color: "#64748b" }}>{currentEquation.displayName}</span>
              </div>

              {/* KHU VỰC CÔNG THỨC & INPUT HỆ SỐ */}
              <div className="formula-line">
                {currentEquation.reactants.map((reactant, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <span>+</span>}
                    <input
                      type="text"
                      className="coeff-box"
                      value={userCoeffs[i] || ""}
                      onChange={(e) => {
                        const next = [...userCoeffs];
                        next[i] = e.target.value;
                        setUserCoeffs(next);
                      }}
                      placeholder="?"
                    />
                    <span>{formatSubstance(reactant.formula)}</span>
                  </React.Fragment>
                ))}

                <span style={{ color: "#fbbf24" }}>→</span>

                {currentEquation.products.map((product, i) => {
                  const inputIndex = currentEquation.reactants.length + i;
                  return (
                    <React.Fragment key={i}>
                      {i > 0 && <span>+</span>}
                      <input
                        type="text"
                        className="coeff-box"
                        value={userCoeffs[inputIndex] || ""}
                        onChange={(e) => {
                          const next = [...userCoeffs];
                          next[inputIndex] = e.target.value;
                          setUserCoeffs(next);
                        }}
                        placeholder="?"
                      />
                      <span>{formatSubstance(product.formula)}</span>
                    </React.Fragment>
                  );
                })}
              </div>

              <p style={{ color: "#94a3b8", fontSize: "13px", lineHeight: "1.5" }}>
                <b>Mẹo giả kim:</b> {currentEquation.hints}
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginTop: "30px" }}>
              <button type="button" className="btn-alchemy" style={{ background: "rgba(255,255,255,0.05)", color: "#fff", border: "1px solid rgba(255,255,255,0.1)" }} onClick={triggerHintService}>
                🔮 Tự động điền (Gợi ý)
              </button>
              <button type="button" className="btn-alchemy" onClick={handleSubmission}>
                ⚡ Kích hoạt phản ứng
              </button>
            </div>
          </div>

        </div>
      )}

      {/* ================= 3. BẢNG TỔNG KẾT VÀ VINH DANH ================= */}
      {gameState === "ended" && (
        <div className="glow-box ended-panel" style={{ zIndex: 10 }}>
          <span style={{ fontSize: "70px" }}>{getRankData().icon}</span>
          <h1 className="main-headline" style={{ marginTop: "15px" }}>{getRankData().title}</h1>
          <p style={{ color: "#94a3b8", fontSize: "14px", fontStyle: "italic", marginBottom: "30px" }}>"{getRankData().desc}"</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "15px", marginBottom: "30px" }}>
            <div style={{ background: "rgba(0,0,0,0.45)", padding: "18px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontSize: "11px", color: "#64748b" }}>CÂN BẰNG ĐÚNG</span>
              <div style={{ fontSize: "28px", fontWeight: "900", color: "var(--neon-emerald)" }}>{correctAttempts} / {activeQuestions.length}</div>
            </div>
            <div style={{ background: "rgba(0,0,0,0.45)", padding: "18px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontSize: "11px", color: "#64748b" }}>TỔNG ĐIỂM SỐ</span>
              <div style={{ fontSize: "28px", fontWeight: "900", color: "#fbbf24" }}>{score}</div>
            </div>
            <div style={{ background: "rgba(0,0,0,0.45)", padding: "18px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontSize: "11px", color: "#64748b" }}>ĐỘ CHÍNH XÁC</span>
              <div style={{ fontSize: "28px", fontWeight: "900", color: "var(--neon-cyan)" }}>{getAccuracyRate()}%</div>
            </div>
          </div>

          <button type="button" className="btn-alchemy" style={{ width: "100%" }} onClick={() => setGameState("setup")}>
            CHẾ TẠO LẠI (CHƠI LẠI) 🔄
          </button>
        </div>
      )}

    </div>
  );
}