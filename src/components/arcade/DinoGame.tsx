"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { sound } from "./sound";
import { Volume2, VolumeX, RotateCcw, Play, Activity } from "lucide-react";

interface Obstacle {
  x: number;
  y: number;
  width: number;
  height: number;
  type: "cactus_small" | "cactus_large" | "cactus_cluster" | "pterodactyl";
  frame?: number;
}

interface HorizonParticle {
  x: number;
  y: number;
  length: number;
  speed: number;
}

export function DinoGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // UI State
  const [gameState, setGameState] = useState<"menu" | "playing" | "gameover">("menu");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [velocityTelemetry, setVelocityTelemetry] = useState("1.0x");

  // Physics & Game Loop State (in ref for zero render lag)
  const stateRef = useRef({
    score: 0,
    speed: 6.2,
    groundY: 230,
    dino: {
      x: 60,
      y: 190,
      width: 44,
      height: 47,
      vy: 0,
      isJumping: false,
      isDucking: false,
      legFrame: 0,
      legTimer: 0,
    },
    obstacles: [] as Obstacle[],
    nextObstacleTimer: 60,
    particles: [] as HorizonParticle[],
    keys: {
      jump: false,
      duck: false,
    },
    milestoneFlashTimer: 0,
  });

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sound.enabled = next;
  };

  useEffect(() => {
    const saved = localStorage.getItem("forvala_dino_runner_high");
    if (!saved) return;
    const val = parseInt(saved, 10) || 0;
    const t = setTimeout(() => setHighScore(val), 0);
    return () => clearTimeout(t);
  }, []);

  const startGame = () => {
    const canvas = canvasRef.current;
    const h = canvas ? canvas.height : 300;
    const groundY = h - 60;

    stateRef.current.score = 0;
    stateRef.current.speed = 6.2;
    stateRef.current.groundY = groundY;
    stateRef.current.dino = {
      x: 60,
      y: groundY - 47,
      width: 44,
      height: 47,
      vy: 0,
      isJumping: false,
      isDucking: false,
      legFrame: 0,
      legTimer: 0,
    };
    stateRef.current.obstacles = [];
    stateRef.current.nextObstacleTimer = 50;
    stateRef.current.milestoneFlashTimer = 0;

    setScore(0);
    setGameState("playing");
    sound.playJump();
  };

  const triggerJump = useCallback(() => {
    const state = stateRef.current;
    if (gameState === "menu" || gameState === "gameover") {
      startGame();
      return;
    }
    if (!state.dino.isJumping) {
      state.dino.vy = -12.4;
      state.dino.isJumping = true;
      sound.playJump();
    }
  }, [gameState]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        e.preventDefault();
        stateRef.current.keys.jump = true;
        triggerJump();
      }
      if (e.code === "ArrowDown" || e.code === "KeyS") {
        e.preventDefault();
        stateRef.current.keys.duck = true;
        stateRef.current.dino.isDucking = true;
        if (stateRef.current.dino.isJumping) {
          // Fast fall mechanic
          stateRef.current.dino.vy += 6;
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        stateRef.current.keys.jump = false;
      }
      if (e.code === "ArrowDown" || e.code === "KeyS") {
        stateRef.current.keys.duck = false;
        stateRef.current.dino.isDucking = false;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [triggerJump]);

  // Main Render & Physics Loop (Canvas 2D, locked 60-120 FPS)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 800;
    canvas.height = 300;
    const groundY = canvas.height - 60;
    stateRef.current.groundY = groundY;

    // Initialize decorative background speed ticks
    if (stateRef.current.particles.length === 0) {
      for (let i = 0; i < 18; i++) {
        stateRef.current.particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * (groundY - 80) + 40,
          length: Math.random() * 20 + 8,
          speed: Math.random() * 0.8 + 0.4,
        });
      }
    }

    let animationId: number;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      const state = stateRef.current;

      // ─── 1. UPDATE PHYSICS ───
      if (gameState === "playing") {
        // Distance & score acceleration
        state.score += 0.16;
        const currentScore = Math.floor(state.score);
        setScore(currentScore);

        // Every 100 pts chime
        if (currentScore > 0 && currentScore % 100 === 0 && state.milestoneFlashTimer === 0) {
          sound.playScoreMilestone();
          state.milestoneFlashTimer = 60;
        }
        if (state.milestoneFlashTimer > 0) {
          state.milestoneFlashTimer--;
        }

        // Speed ramp up smoothly
        state.speed = Math.min(14.0, 6.2 + state.score * 0.0035);
        setVelocityTelemetry(`${(state.speed / 6.2).toFixed(1)}x`);

        // Dino gravity & vertical motion
        const gravity = state.dino.isDucking ? 1.0 : 0.64;
        state.dino.vy += gravity;
        state.dino.y += state.dino.vy;

        // Ground collision
        const baseHeight = state.dino.isDucking ? 28 : 47;
        const baseWidth = state.dino.isDucking ? 58 : 44;
        state.dino.width = baseWidth;
        state.dino.height = baseHeight;

        if (state.dino.y >= groundY - baseHeight) {
          state.dino.y = groundY - baseHeight;
          state.dino.vy = 0;
          state.dino.isJumping = false;
        }

        // Leg running animation
        state.dino.legTimer++;
        if (state.dino.legTimer > 5) {
          state.dino.legFrame = state.dino.legFrame === 0 ? 1 : 0;
          state.dino.legTimer = 0;
        }

        // Obstacle Spawning
        state.nextObstacleTimer--;
        if (state.nextObstacleTimer <= 0) {
          const rand = Math.random();
          let newObs: Obstacle;

          // Flying pterodactyl only appears after score > 180
          if (state.score > 180 && rand < 0.28) {
            // Flight height: low (must duck or jump) or mid
            const flyY = rand < 0.14 ? groundY - 35 : groundY - 60;
            newObs = {
              x: w + 20,
              y: flyY,
              width: 40,
              height: 28,
              type: "pterodactyl",
              frame: 0,
            };
          } else if (rand < 0.55) {
            newObs = {
              x: w + 20,
              y: groundY - 42,
              width: 20,
              height: 42,
              type: "cactus_small",
            };
          } else if (rand < 0.8) {
            newObs = {
              x: w + 20,
              y: groundY - 52,
              width: 26,
              height: 52,
              type: "cactus_large",
            };
          } else {
            newObs = {
              x: w + 20,
              y: groundY - 44,
              width: 48,
              height: 44,
              type: "cactus_cluster",
            };
          }

          state.obstacles.push(newObs);
          // Min distance between obstacles decreases with speed
          const minGap = Math.max(38, 75 - state.speed * 2);
          state.nextObstacleTimer = Math.floor(Math.random() * 45 + minGap);
        }

        // Move obstacles & Collision Detection
        for (let i = state.obstacles.length - 1; i >= 0; i--) {
          const obs = state.obstacles[i];
          obs.x -= state.speed;

          if (obs.type === "pterodactyl" && obs.frame !== undefined) {
            obs.frame = (obs.frame + 0.15) % 2;
          }

          // AABB Hitbox detection with 4px inner padding for forgiving gameplay
          const pad = 5;
          const dinoLeft = state.dino.x + pad;
          const dinoRight = state.dino.x + state.dino.width - pad;
          const dinoTop = state.dino.y + pad;
          const dinoBottom = state.dino.y + state.dino.height - pad;

          const obsLeft = obs.x + pad;
          const obsRight = obs.x + obs.width - pad;
          const obsTop = obs.y + pad;
          const obsBottom = obs.y + obs.height - pad;

          if (
            dinoRight > obsLeft &&
            dinoLeft < obsRight &&
            dinoBottom > obsTop &&
            dinoTop < obsBottom
          ) {
            // Collision!
            sound.playCrash();
            setGameState("gameover");
            setHighScore((prev) => {
              const updated = Math.max(prev, Math.floor(state.score));
              localStorage.setItem("forvala_dino_runner_high", String(updated));
              return updated;
            });
            break;
          }

          // Remove off-screen obstacles
          if (obs.x + obs.width < -30) {
            state.obstacles.splice(i, 1);
          }
        }

        // Parallax speed particles
        state.particles.forEach((p) => {
          p.x -= p.speed * (state.speed * 0.4);
          if (p.x < -30) {
            p.x = w + Math.random() * 50;
            p.y = Math.random() * (groundY - 80) + 40;
          }
        });
      }

      // ─── 2. GRAPHICS RENDERING (High-Art Swiss Brutalist Monochrome) ───
      // Pure deep black canvas
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, h);

      // Fine sub-pixel architectural grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 1;
      for (let x = 40; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Background horizon dashed motion lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
      ctx.lineWidth = 1;
      state.particles.forEach((p) => {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.length, p.y);
        ctx.stroke();
      });

      // Ground Line (Architectural 1px Hairline with moving distance ticks)
      ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(w, groundY);
      ctx.stroke();

      // Moving ground tick markers
      ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
      ctx.lineWidth = 1;
      const groundOffset = (state.score * 8) % 30;
      for (let gx = -groundOffset; gx < w; gx += 30) {
        ctx.beginPath();
        ctx.moveTo(gx, groundY + 4);
        ctx.lineTo(gx + 12, groundY + 4);
        ctx.stroke();
      }

      // ─── DRAW DINO (Iconic Pixel Art Silhouette) ───
      ctx.save();
      ctx.fillStyle = "#ffffff";
      const dx = Math.round(state.dino.x);
      const dy = Math.round(state.dino.y);

      if (state.dino.isDucking && !state.dino.isJumping) {
        // ─── DUCKING DINO ───
        // Head & Snout (extended forward)
        ctx.fillRect(dx + 26, dy + 2, 28, 12);
        ctx.fillRect(dx + 48, dy + 4, 8, 6);
        // Eye (negative space dot)
        ctx.fillStyle = "#000000";
        ctx.fillRect(dx + 38, dy + 4, 4, 4);
        ctx.fillStyle = "#ffffff";

        // Body
        ctx.fillRect(dx + 8, dy + 8, 26, 14);
        // Tail
        ctx.fillRect(dx, dy + 6, 8, 8);
        ctx.fillRect(dx - 4, dy + 4, 4, 6);

        // Running Legs (Ducking)
        if (state.dino.legFrame === 0) {
          ctx.fillRect(dx + 12, dy + 22, 6, 6);
          ctx.fillRect(dx + 26, dy + 20, 6, 8);
        } else {
          ctx.fillRect(dx + 12, dy + 20, 6, 8);
          ctx.fillRect(dx + 26, dy + 22, 6, 6);
        }
      } else {
        // ─── STANDING / JUMPING DINO ───
        // Head
        ctx.fillRect(dx + 22, dy, 20, 16);
        ctx.fillRect(dx + 16, dy + 4, 6, 12);
        ctx.fillRect(dx + 36, dy + 4, 8, 10);
        // Eye (negative space)
        ctx.fillStyle = "#000000";
        ctx.fillRect(dx + 26, dy + 4, 4, 4);
        ctx.fillStyle = "#ffffff";

        // Snout Teeth notch
        ctx.fillRect(dx + 40, dy + 10, 4, 2);

        // Neck & Chest
        ctx.fillRect(dx + 16, dy + 16, 14, 10);
        // Tiny Arm
        ctx.fillRect(dx + 30, dy + 22, 6, 3);
        ctx.fillRect(dx + 34, dy + 25, 2, 3);

        // Body
        ctx.fillRect(dx + 8, dy + 20, 18, 16);
        // Tail
        ctx.fillRect(dx + 2, dy + 18, 6, 8);
        ctx.fillRect(dx - 2, dy + 16, 4, 6);

        // Legs
        if (state.dino.isJumping) {
          // Jumping posture (tucked)
          ctx.fillRect(dx + 12, dy + 36, 4, 8);
          ctx.fillRect(dx + 22, dy + 36, 4, 8);
        } else if (state.dino.legFrame === 0) {
          // Left leg down, right leg up
          ctx.fillRect(dx + 12, dy + 36, 4, 11);
          ctx.fillRect(dx + 12, dy + 45, 6, 2);
          ctx.fillRect(dx + 22, dy + 36, 4, 7);
        } else {
          // Left leg up, right leg down
          ctx.fillRect(dx + 12, dy + 36, 4, 7);
          ctx.fillRect(dx + 22, dy + 36, 4, 11);
          ctx.fillRect(dx + 22, dy + 45, 6, 2);
        }
      }
      ctx.restore();

      // ─── DRAW OBSTACLES ───
      ctx.save();
      ctx.fillStyle = "#ffffff";
      state.obstacles.forEach((obs) => {
        const ox = Math.round(obs.x);
        const oy = Math.round(obs.y);

        if (obs.type === "cactus_small") {
          // Single Small Cactus
          ctx.fillRect(ox + 6, oy, 8, obs.height);
          // Left arm
          ctx.fillRect(ox, oy + 10, 6, 4);
          ctx.fillRect(ox, oy + 6, 4, 8);
          // Right arm
          ctx.fillRect(ox + 14, oy + 14, 6, 4);
          ctx.fillRect(ox + 16, oy + 10, 4, 8);
        } else if (obs.type === "cactus_large") {
          // Single Large Cactus
          ctx.fillRect(ox + 8, oy, 10, obs.height);
          // Left arm
          ctx.fillRect(ox, oy + 14, 8, 5);
          ctx.fillRect(ox, oy + 8, 5, 12);
          // Right arm
          ctx.fillRect(ox + 18, oy + 20, 8, 5);
          ctx.fillRect(ox + 21, oy + 14, 5, 12);
        } else if (obs.type === "cactus_cluster") {
          // Double / Triple Cactus Cluster
          ctx.fillRect(ox + 4, oy + 4, 7, obs.height - 4);
          ctx.fillRect(ox + 18, oy, 8, obs.height);
          ctx.fillRect(ox + 32, oy + 8, 7, obs.height - 8);
          ctx.fillRect(ox + 11, oy + 14, 7, 4);
          ctx.fillRect(ox + 26, oy + 18, 6, 4);
        } else if (obs.type === "pterodactyl") {
          // Low-flying Drone / Pterodactyl
          const wingUp = Math.floor(obs.frame || 0) === 0;
          ctx.fillRect(ox + 12, oy + 8, 18, 8);
          ctx.fillRect(ox + 4, oy + 10, 8, 4); // Head/Beak
          // Eyes
          ctx.fillStyle = "#000000";
          ctx.fillRect(ox + 8, oy + 10, 2, 2);
          ctx.fillStyle = "#ffffff";

          if (wingUp) {
            ctx.fillRect(ox + 16, oy, 8, 8); // Wing top
          } else {
            ctx.fillRect(ox + 16, oy + 16, 8, 8); // Wing bottom
          }
        }
      });
      ctx.restore();

      // ─── TOP RIGHT TELEMETRY SCORE ───
      ctx.save();
      ctx.font = "bold 13px monospace";
      ctx.textAlign = "right";

      const formattedScore = String(Math.floor(state.score)).padStart(5, "0");
      const formattedHigh = String(highScore).padStart(5, "0");

      // Score flash on 100 milestone
      const isFlashing = state.milestoneFlashTimer > 0 && Math.floor(state.milestoneFlashTimer / 8) % 2 === 0;

      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      ctx.fillText(`HI ${formattedHigh}`, w - 100, 32);

      ctx.fillStyle = isFlashing ? "#000000" : "#ffffff";
      if (isFlashing) {
        ctx.fillRect(w - 92, 18, 68, 18);
        ctx.fillStyle = "#ffffff";
      }
      ctx.fillText(formattedScore, w - 28, 32);
      ctx.restore();

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationId);
  }, [gameState, highScore]);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-4xl mx-auto bg-black text-white overflow-hidden border border-white/[0.12] flex flex-col font-mono select-none"
    >
      {/* Top Telemetry Header Bar */}
      <div className="flex items-center justify-between px-5 py-3 bg-[#07090c] border-b border-white/[0.08] text-xs">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 bg-white animate-pulse" />
          <span className="font-semibold tracking-[0.25em] text-white uppercase text-[10px]">
            FORVALA · OFFLINE DINO RUNNER
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 bg-white/[0.04] text-[9px] text-neutral-400 border border-white/10 uppercase tracking-widest">
            FIG. 04 // T-REX BENCHMARK
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleSound}
            className="p-1.5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors border border-transparent hover:border-white/10"
            title={soundEnabled ? "Mute Acoustic Audio" : "Unmute Acoustic Audio"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-neutral-500" />}
          </button>

          <button
            onClick={startGame}
            className="p-1.5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors border border-transparent hover:border-white/10"
            title="Reset Game"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Primary Mathematical HUD */}
      <div className="grid grid-cols-3 items-center px-6 py-2.5 bg-[#05070a] border-b border-white/[0.06] text-center">
        <div className="flex flex-col items-start">
          <span className="text-[9px] tracking-[0.2em] text-neutral-400 uppercase font-mono">
            DISTANCE
          </span>
          <span className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            {String(score).padStart(5, "0")}
          </span>
        </div>

        <div className="flex flex-col items-center">
          <span className="text-[9px] text-neutral-400 uppercase tracking-widest font-mono">
            CADENCE SPEED
          </span>
          <div className="flex items-center gap-1.5 text-xs text-neutral-300 font-mono font-semibold">
            <span>{velocityTelemetry}</span>
          </div>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-[9px] tracking-[0.2em] text-neutral-400 uppercase font-mono">
            ALL-TIME RECORD
          </span>
          <span className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            {String(highScore).padStart(5, "0")}
          </span>
        </div>
      </div>

      {/* Main Simulation Canvas */}
      <div
        onClick={triggerJump}
        className="relative w-full aspect-[800/300] bg-black cursor-pointer overflow-hidden touch-none"
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
        />

        {/* Live System Telemetry Stream (Bottom Corner) */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[9px] font-mono text-neutral-500 pointer-events-none">
          <div className="flex items-center gap-2">
            <Activity className="w-3 h-3 text-white/50" />
            <span className="text-neutral-400">
              {gameState === "playing"
                ? "RUNNER ACTIVE // DODGE OBSTACLES"
                : gameState === "gameover"
                ? "COLLISION DETECTED // SYSTEM HALTED"
                : "READY // PRESS SPACE OR TAP TO JUMP"}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-neutral-400">
            <span>GRAVITY: 9.8m/s²</span>
            <span>FRAME RATE: 120 FPS</span>
          </div>
        </div>

        {/* State Overlay: Initial Menu */}
        {gameState === "menu" && (
          <div className="absolute inset-0 bg-black/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center z-20">
            <span className="px-3 py-1 bg-white/[0.04] border border-white/10 text-white text-[10px] font-mono tracking-widest uppercase mb-4">
              CHROME OFFLINE RUNNER // SWISS BRUTALIST EDITION
            </span>

            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.03em] mb-2 font-sans">
              T-Rex Dino Runner
            </h2>
            <p className="max-w-md text-xs sm:text-sm text-neutral-400 mb-6 font-sans font-light leading-relaxed">
              Game lompat dinosaurus klasik tanpa koneksi. Lompat melewati kaktus dan merunduk di bawah rintangan terbang dengan presisi timing.
            </p>

            <button
              onClick={startGame}
              className="group flex items-center gap-2.5 px-8 py-3.5 bg-white text-black hover:bg-neutral-200 font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-300 border border-white"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Mulai Berlari [SPACE]</span>
            </button>

            {/* Precision Controls Note */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[10px] text-neutral-400 font-mono">
              <span className="bg-white/[0.04] px-2.5 py-1 border border-white/10">
                <kbd className="text-white font-semibold">SPACE / ↑ / W</kbd> Lompat
              </span>
              <span className="bg-white/[0.04] px-2.5 py-1 border border-white/10">
                <kbd className="text-white font-semibold">↓ / S</kbd> Merunduk / Cepat Turun
              </span>
              <span className="bg-white/[0.04] px-2.5 py-1 border border-white/10">
                <kbd className="text-white font-semibold">Klik / Tap</kbd> Lompat
              </span>
            </div>
          </div>
        )}

        {/* State Overlay: Game Over */}
        {gameState === "gameover" && (
          <div className="absolute inset-0 bg-black/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center z-20">
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-[-0.03em] mb-2 font-sans">
              G A M E   O V E R
            </h2>
            <p className="text-xs text-neutral-400 mb-6 font-mono">
              Distance: {score}m · Record: {highScore}m
            </p>

            <button
              onClick={startGame}
              className="flex items-center gap-2.5 px-7 py-3 bg-white text-black hover:bg-neutral-200 font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-300 border border-white"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Coba Lagi [SPACE]</span>
            </button>
          </div>
        )}
      </div>

      {/* Mobile Touch Control Bar */}
      <div className="md:hidden flex items-center justify-between p-3.5 bg-[#05070a] border-t border-white/[0.08] font-mono">
        <button
          onPointerDown={() => {
            stateRef.current.keys.duck = true;
            stateRef.current.dino.isDucking = true;
            if (stateRef.current.dino.isJumping) {
              stateRef.current.dino.vy += 6;
            }
          }}
          onPointerUp={() => {
            stateRef.current.keys.duck = false;
            stateRef.current.dino.isDucking = false;
          }}
          className="px-6 h-11 bg-white/5 active:bg-white/20 flex items-center justify-center text-white text-xs font-semibold tracking-wider border border-white/10 uppercase"
        >
          ▼ DUCK (RUNDUK)
        </button>

        <button
          onClick={triggerJump}
          className="px-8 h-11 bg-white active:bg-neutral-300 text-black font-mono font-semibold text-xs tracking-[0.2em] uppercase flex items-center gap-1.5"
        >
          ▲ JUMP (LOMPAT)
        </button>
      </div>
    </div>
  );
}

