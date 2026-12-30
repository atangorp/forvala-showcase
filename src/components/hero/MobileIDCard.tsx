"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useAnimation, PanInfo } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { User } from "@supabase/supabase-js";
import { SPEECH_MESSAGES, getUserFirstName } from "./types";

interface MobileIDCardProps {
  position: "left" | "right";
  type?: "person" | "brand";
  currentUser?: User | null;
}

export function MobileIDCard({ 
  position, 
  type = "person",
  currentUser,
}: MobileIDCardProps) {
  const [isToggled, setIsToggled] = useState(false);
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const controls = useAnimation();

  // Speech bubble states for person card on mobile
  const [isBubbleDismissed, setIsBubbleDismissed] = useState(false);
  const [bubbleMsgIndex, setBubbleMsgIndex] = useState(0);
  const [isThinking, setIsThinking] = useState(true);
  const thinkingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!currentUser || type !== "person") return;

    setIsThinking(true);
    const enterTimer = setTimeout(() => {
      setIsThinking(true);
      thinkingTimeoutRef.current = setTimeout(() => {
        setIsThinking(false);
      }, 550);
    }, 1400);

    return () => {
      clearTimeout(enterTimer);
      if (thinkingTimeoutRef.current) clearTimeout(thinkingTimeoutRef.current);
    };
  }, [currentUser, type]);

  const firstName = getUserFirstName(currentUser ?? null);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 50 || Math.abs(info.velocity.y) > 300 || Math.abs(info.offset.x) > 50) {
      controls.start({
        rotateY: [0, 360, 720],
        transition: { duration: 1.5, ease: "easeOut" }
      });
    }
  };

  const initialRotate = position === "left" ? -6 : 6;
  const positionClass = position === "left" ? "left-2 sm:left-4" : "right-2 sm:right-4";
  const yOffsetClass = position === "left" ? "top-[22vh]" : "top-[28vh]";
  const cardRotate = useTransform(cardX, (x: number) => initialRotate + (Number(x) * 0.05));

  const handlePhotoClick = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    setIsToggled((prev) => !prev);

    if (type === "person") {
      if (isBubbleDismissed) {
        setIsBubbleDismissed(false);
      }
      setIsThinking(true);
      if (thinkingTimeoutRef.current) clearTimeout(thinkingTimeoutRef.current);
      thinkingTimeoutRef.current = setTimeout(() => {
        setIsThinking(false);
      }, 300);
      setBubbleMsgIndex((prev) => (prev + 1) % SPEECH_MESSAGES.length);
    }
  };

  return (
    <div className={`absolute top-0 ${positionClass} w-24 h-56 z-40 pointer-events-none`}>
      {/* Speech bubble for mobile floating above & left of the person card */}
      {type === "person" && currentUser && !isBubbleDismissed && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 4 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{
              x: cardX,
              y: cardY,
              rotateZ: cardRotate,
            }}
            className={`absolute ${yOffsetClass} -translate-y-11 -left-28 sm:-left-32 z-50 w-max max-w-[145px] sm:max-w-[160px] pointer-events-auto select-none`}
          >
            <motion.div
              layout
              transition={{
                layout: { duration: 0.2, ease: "easeOut" },
                y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
              }}
              animate={{ y: [0, -3, 0] }}
              onClick={(e) => {
                e.stopPropagation();
                setIsThinking(true);
                if (thinkingTimeoutRef.current) clearTimeout(thinkingTimeoutRef.current);
                thinkingTimeoutRef.current = setTimeout(() => {
                  setIsThinking(false);
                }, 300);
                setBubbleMsgIndex((prev) => (prev + 1) % SPEECH_MESSAGES.length);
              }}
              className="relative bg-white/95 backdrop-blur-sm text-neutral-950 px-2.5 py-1.5 rounded-xl border border-neutral-300/90 shadow-[0_8px_20px_rgba(0,0,0,0.12),0_2px_6px_rgba(0,0,0,0.06)] cursor-pointer"
            >
              {/* Dismiss button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsBubbleDismissed(true);
                }}
                className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-500 hover:text-neutral-900 rounded-full flex items-center justify-center border border-neutral-300 shadow-xs cursor-pointer transition-colors z-20"
                title="Close greeting"
              >
                <X className="w-2 h-2" />
              </button>

              {/* Message Content: Single bubble holding thinking dots then transforming to text */}
              <div className="relative min-h-[16px] flex items-center pr-1.5">
                <AnimatePresence mode="wait" initial={false}>
                  {isThinking ? (
                    <motion.div
                      key="thinking"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.12 }}
                      className="flex items-center gap-1 py-0.5 px-0.5 h-[16px]"
                    >
                      <motion.span
                        animate={{ y: [0, -2.5, 0], opacity: [0.35, 1, 0.35] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                        className="w-1 h-1 rounded-full bg-neutral-800 block"
                      />
                      <motion.span
                        animate={{ y: [0, -2.5, 0], opacity: [0.35, 1, 0.35] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                        className="w-1 h-1 rounded-full bg-neutral-800 block"
                      />
                      <motion.span
                        animate={{ y: [0, -2.5, 0], opacity: [0.35, 1, 0.35] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                        className="w-1 h-1 rounded-full bg-neutral-800 block"
                      />
                    </motion.div>
                  ) : (
                    <motion.p
                      key={`msg-${bubbleMsgIndex}`}
                      initial={{ opacity: 0, y: 2 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -2 }}
                      transition={{ duration: 0.18 }}
                      className="text-[10px] sm:text-[10.5px] font-medium text-neutral-800 leading-[1.3] tracking-tight"
                    >
                      {SPEECH_MESSAGES[bubbleMsgIndex % SPEECH_MESSAGES.length](firstName)}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Speech tail pointer */}
              <div className="absolute -bottom-1 right-3.5 w-2 h-2 bg-white border-b border-r border-neutral-300/90 rotate-45" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      )}

      <motion.div
        className={`absolute ${yOffsetClass} left-0 w-full bg-white/[0.08] backdrop-blur-md rounded-[16px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] p-2 border border-white/30 flex flex-col items-center z-10 pointer-events-auto overflow-hidden`}
        drag
        dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
        dragElastic={0.8}
        dragTransition={{ bounceStiffness: 400, bounceDamping: 12 }}
        style={{ 
          x: cardX, 
          y: cardY, 
          rotateZ: cardRotate,
          cursor: "grab" 
        }}
        whileDrag={{ cursor: "grabbing" }}
        animate={controls}
        onDragEnd={handleDragEnd}
        onClick={type === "person" ? handlePhotoClick : undefined}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.05] to-white/[0.1] pointer-events-none" />
        <div className="w-6 h-1 rounded-full bg-white/20 mb-2 shadow-inner relative z-10" />
        
        {type === "brand" ? (
          <div 
            className={`relative w-full aspect-[4/5] rounded-xl overflow-hidden mb-2 shadow-[0_8px_16px_rgba(0,0,0,0.1)] border border-white/20 z-10 ${
              isToggled ? "bg-[#0a0a0a] text-white" : "bg-white text-black"
            } flex flex-col items-center justify-between p-2.5 transition-colors duration-700 cursor-pointer select-none`}
            onClick={() => setIsToggled(!isToggled)}
          >
            <span className={`text-[7px] font-mono tracking-[0.25em] ${isToggled ? "text-white/40" : "text-black/40"} uppercase transition-colors duration-700`}>
              FORVALA
            </span>
            <div className="relative w-16 h-11 flex items-center justify-center my-auto">
              <Image
                src="/images/logo-forvala-new.png"
                alt="FORVALA Logo"
                fill
                sizes="64px"
                className={`object-contain transition-all duration-700 ${isToggled ? "invert brightness-200" : ""}`}
              />
            </div>
            <span className={`text-[6.5px] font-mono tracking-widest ${isToggled ? "text-white/50" : "text-black/50"} uppercase transition-colors duration-700`}>
              FOR VALUE
            </span>
          </div>
        ) : (
          <div 
            className="relative w-full aspect-[4/5] rounded-xl overflow-hidden mb-2 shadow-[0_8px_16px_rgba(0,0,0,0.1)] border border-white/20 z-10 bg-black/5 cursor-pointer select-none"
            onClick={handlePhotoClick}
          >
            <Image
              src="/images/foto_fathan.png"
              alt="Fathan Orvala"
              fill
              sizes="96px"
              className={`object-cover object-top ${isToggled ? 'grayscale-0 scale-[1.08]' : 'grayscale scale-100'} transition-all duration-700 ease-in-out`}
            />
          </div>
        )}

        <div className="mt-1 w-full flex justify-center items-center opacity-10 relative z-10">
          <div className="w-3 h-0.5 bg-white rounded-full" />
        </div>
      </motion.div>
    </div>
  );
}
