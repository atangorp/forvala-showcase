"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  X,
  Send,
  Trash2,
  LogOut,
  Loader2,
  Sparkles,
  Heart,
  Reply,
  Share2,
  Copy,
  Check,
  Smartphone,
  ChevronDown,
  CornerDownRight,
  Pin,
} from "lucide-react";
import {
  supabase,
  isSupabaseConfigured,
  GuestbookMessage,
  ADMIN_EMAIL,
  stripAuthUrlArtifacts,
} from "@/lib/supabase";
import { User } from "@supabase/supabase-js";
import { EASE_OUT_EXPO, EASE_OUT_BACK } from "@/lib/animations";
import { MagneticButton } from "./MagneticButton";
import { SITE_URL } from "@/data/contact";

function getCanonicalOrigin(): string {
  if (typeof window === "undefined") return SITE_URL;
  const host = window.location.hostname.toLowerCase();
  if (
    host === "forvala.me" ||
    host === "www.forvala.me" ||
    host === "forvala.vercel.app"
  ) {
    return SITE_URL;
  }
  return window.location.origin;
}

// Curated AI Chat Speech Messages (monochrome, no emojis or playful icons)
export const SPEECH_MESSAGES = [
  "Hey! Welcome to FORVALA — exploring web apps and automation workflows?",
  "Curious about my projects and papers? Check out the Projects tab.",
  "Feel free to drop a comment in the guestbook below.",
  "Seen the projects below? Let me know your thoughts!",
  "Shipping practical web apps and clean UI/UX is my daily focus.",
  "Still exploring? Ask anything!",
  "You really enjoy clicking here, don't you?",
  "Alright, officially out of words. Catch you later!",
  "So, nice weather today, huh?",
  "There's not much more to say here. Just browsing around.",
];

export interface ParsedMessageContent {
  text: string;
  gifUrl?: string;
  replyTo?: {
    id: string;
    rootId?: string;
    userName: string;
    text: string;
  };
}

export function parseMessageContent(raw: string): ParsedMessageContent {
  if (!raw) return { text: "" };

  if (raw.startsWith("{") && raw.endsWith("}")) {
    try {
      const data = JSON.parse(raw);
      if (data && (data.type === "rich" || data.text !== undefined || data.gifUrl !== undefined)) {
        return {
          text: data.text || "",
          gifUrl: data.gifUrl || undefined,
          replyTo: data.replyTo || undefined,
        };
      }
    } catch {
      // not JSON, fallback to plain
    }
  }

  const trimmed = raw.trim();
  if (trimmed.startsWith("http") && (trimmed.endsWith(".gif") || trimmed.includes("media.giphy.com"))) {
    return {
      text: "",
      gifUrl: trimmed,
    };
  }

  return { text: raw };
}

// GitHub SVG Icon
const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

// Google SVG Icon
const GoogleIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
    />
  </svg>
);

// Social Media Icons for Sharing
const InstagramIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const WhatsAppIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const TwitterXIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const TelegramIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
);

function formatRelativeTime(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 30) return "Just now";
    if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  } catch {
    return "Recently";
  }
}

function ProfileHoverCard({
  name,
  avatar,
  isAuthor,
  createdAt,
  commentCount,
  alignRight = false,
}: {
  name: string;
  avatar: string | null;
  isAuthor: boolean;
  createdAt: string;
  commentCount: number;
  alignRight?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: -4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -4 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute ${alignRight ? "right-0" : "left-0"} top-full mt-2 z-[99] w-52 p-3 bg-white/98 backdrop-blur-xl text-neutral-900 rounded-2xl border border-neutral-200/90 shadow-[0_14px_30px_rgba(0,0,0,0.1),0_4px_10px_rgba(0,0,0,0.04)] pointer-events-none select-none`}
    >
      {/* Top: Avatar & Name */}
      <div className="flex items-center gap-2.5 mb-2.5">
        <div className="relative shrink-0">
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatar}
              alt={name}
              className="w-9 h-9 rounded-full object-cover border border-neutral-200 shadow-xs"
            />
          ) : (
            <div
              className={`w-9 h-9 rounded-full ${
                isAuthor ? "bg-black text-white" : "bg-neutral-100 text-neutral-800"
              } font-bold flex items-center justify-center text-xs border border-neutral-200`}
            >
              {(name || "U")[0].toUpperCase()}
            </div>
          )}
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-black border-2 border-white" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h4 className="text-xs font-bold text-neutral-900 truncate leading-tight">
              {name}
            </h4>
            {isAuthor && (
              <span className="shrink-0 text-[8px] font-mono px-1.5 py-0.5 rounded bg-black text-white font-semibold">
                AUTHOR
              </span>
            )}
          </div>
          <p className="text-[10px] text-neutral-500 font-mono mt-0.5 truncate">
            {isAuthor ? "Author @ Forvala" : "Guest Participant"}
          </p>
        </div>
      </div>

      {/* Bottom stats: Message count & comment time */}
      <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-[10px] font-mono text-neutral-500">
        <span className="flex items-center gap-1 text-neutral-700">
          <span className="text-black font-bold">{commentCount}</span> {commentCount > 1 ? "messages" : "message"}
        </span>
        <span className="text-neutral-300">•</span>
        <span className="text-neutral-500">
          {new Date(createdAt).toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
          })}
        </span>
      </div>
    </motion.div>
  );
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<GuestbookMessage[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hoveredProfileMsgId, setHoveredProfileMsgId] = useState<string | null>(null);
  const [isPinnedDismissed, setIsPinnedDismissed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const messagesContentRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const justOpenedRef = useRef<boolean>(false);

  const [likesMap, setLikesMap] = useState<Record<string, number>>({});
  const [userLikedSet, setUserLikedSet] = useState<Set<string>>(new Set());
  const [replyingTo, setReplyingTo] = useState<{
    id: string;
    rootId?: string;
    userName: string;
    text: string;
  } | null>(null);
  const [expandedThreads, setExpandedThreads] = useState<Record<string, boolean>>({});

  const toggleThread = (rootId: string) => {
    setExpandedThreads((prev) => ({
      ...prev,
      [rootId]: !prev[rootId],
    }));
  };

  const [highlightedCommentId, setHighlightedCommentId] = useState<string | null>(null);

  // Group messages into Root Messages and Threaded Child Replies (TikTok / IG style)
  const { messageMap, findRootId, rootMessages, repliesByRootId } = useMemo(() => {
    const map = new Map<string, GuestbookMessage>();
    messages.forEach((m) => map.set(m.id, m));

    const getRoot = (msg: GuestbookMessage, visited = new Set<string>()): string | null => {
      if (visited.has(msg.id)) return null;
      visited.add(msg.id);
      const parsed = parseMessageContent(msg.message);
      const parentId = parsed.replyTo?.id;
      if (!parentId || !map.has(parentId)) return null;
      const parentMsg = map.get(parentId)!;
      const grandRoot = getRoot(parentMsg, visited);
      return grandRoot || parentMsg.id;
    };

    const roots: GuestbookMessage[] = [];
    const repliesMap = new Map<string, GuestbookMessage[]>();

    messages.forEach((msg) => {
      const rootId = getRoot(msg);
      if (rootId) {
        const list = repliesMap.get(rootId) || [];
        list.push(msg);
        repliesMap.set(rootId, list);
      } else {
        roots.push(msg);
      }
    });

    return {
      messageMap: map,
      findRootId: getRoot,
      rootMessages: roots,
      repliesByRootId: repliesMap,
    };
  }, [messages]);

  // Check URL query param or hash for direct comment deep link (e.g. ?comment=xyz or #comment-xyz)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkDirectComment = () => {
      const searchParams = new URLSearchParams(window.location.search);
      const commentParam = searchParams.get("comment");
      const hash = window.location.hash;
      const hashMatch = hash.match(/#comment-([a-zA-Z0-9_-]+)/);
      const targetId = commentParam || (hashMatch ? hashMatch[1] : null);

      if (targetId) {
        setIsOpen(true);
        setHighlightedCommentId(targetId);
      }
    };

    checkDirectComment();
    window.addEventListener("popstate", checkDirectComment);
    window.addEventListener("hashchange", checkDirectComment);

    return () => {
      window.removeEventListener("popstate", checkDirectComment);
      window.removeEventListener("hashchange", checkDirectComment);
    };
  }, []);

  // When a comment is targeted from link, expand thread if nested, scroll to it, and highlight
  useEffect(() => {
    if (!highlightedCommentId || loading || !isOpen) return;

    const targetMsg = messageMap.get(highlightedCommentId);
    if (targetMsg) {
      const rootId = findRootId(targetMsg);
      if (rootId) {
        setExpandedThreads((prev) => ({ ...prev, [rootId]: true }));
      }
    }

    // Smoothly scroll to the target comment bubble
    const scrollTimer = setTimeout(() => {
      const el = document.getElementById(`comment-${highlightedCommentId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 450);

    // Fade out highlight effect after 5 seconds
    const clearTimer = setTimeout(() => {
      setHighlightedCommentId(null);
    }, 5000);

    return () => {
      clearTimeout(scrollTimer);
      clearTimeout(clearTimer);
    };
  }, [highlightedCommentId, loading, isOpen, messageMap, findRootId]);



  // Load local likes from storage
  useEffect(() => {
    try {
      const savedLikes = localStorage.getItem("forvala_guestbook_likes");
      if (savedLikes) setLikesMap(JSON.parse(savedLikes));
      const savedLikedUsers = localStorage.getItem("forvala_guestbook_user_liked");
      if (savedLikedUsers) setUserLikedSet(new Set(JSON.parse(savedLikedUsers)));
    } catch (e) {
      console.warn("Error reading likes from storage:", e);
    }
  }, []);

  const handleToggleLike = (msgId: string) => {
    setUserLikedSet((prevSet) => {
      const nextSet = new Set(prevSet);
      const isCurrentlyLiked = nextSet.has(msgId);

      setLikesMap((prevMap) => {
        const currentCount = prevMap[msgId] || 0;
        const nextCount = isCurrentlyLiked ? Math.max(0, currentCount - 1) : currentCount + 1;
        const nextMap = { ...prevMap, [msgId]: nextCount };
        try {
          localStorage.setItem("forvala_guestbook_likes", JSON.stringify(nextMap));
        } catch {}
        return nextMap;
      });

      if (isCurrentlyLiked) {
        nextSet.delete(msgId);
      } else {
        nextSet.add(msgId);
      }
      try {
        localStorage.setItem("forvala_guestbook_user_liked", JSON.stringify(Array.from(nextSet)));
      } catch {}

      return nextSet;
    });
  };

  const handleStartReply = (msg: GuestbookMessage, parsed: ParsedMessageContent, rootParentId?: string) => {
    const parentRootId = rootParentId || msg.id;
    setReplyingTo({
      id: msg.id,
      rootId: parentRootId,
      userName: msg.user_name || "User",
      text: parsed.text || (parsed.gifUrl ? "[GIF Sticker]" : "Message"),
    });
    if (parentRootId) {
      setExpandedThreads((prev) => ({ ...prev, [parentRootId]: true }));
    }
    textareaRef.current?.focus();
  };

  const [activeShareMsg, setActiveShareMsg] = useState<{
    id: string;
    userName: string;
    text: string;
    url: string;
  } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedInstagram, setCopiedInstagram] = useState(false);
  const [deletingMsgId, setDeletingMsgId] = useState<string | null>(null);

  const handleShareMessage = (msg: GuestbookMessage, parsed: ParsedMessageContent) => {
    const shareUrl = `${getCanonicalOrigin()}/?comment=${encodeURIComponent(msg.id)}`;
    setActiveShareMsg({
      id: msg.id,
      userName: msg.user_name || "User",
      text: parsed.text || (parsed.gifUrl ? "[GIF Sticker]" : "Message"),
      url: shareUrl,
    });
  };

  const handleCopyShareLink = async (textToCopy: string) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (err) {
      console.warn("Failed to copy link:", err);
    }
  };

  const handleShareInstagram = async () => {
    if (!activeShareMsg) return;
    const formatted = `"${activeShareMsg.text}" — @${activeShareMsg.userName} di FORVALA (${activeShareMsg.url})`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedInstagram(true);
      setTimeout(() => {
        setCopiedInstagram(false);
        window.open("https://instagram.com", "_blank");
      }, 1000);
    } catch {
      window.open("https://instagram.com", "_blank");
    }
  };

  const handleNativeDeviceShare = async () => {
    if (!activeShareMsg) return;
    const shareText = `"${activeShareMsg.text}" — @${activeShareMsg.userName}`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "FORVALA Live Chat",
          text: shareText,
          url: activeShareMsg.url,
        });
        setActiveShareMsg(null);
      } catch (err: unknown) {
        if (err instanceof Error && err.name === "AbortError") return;
      }
    } else {
      handleCopyShareLink(`${shareText} (${activeShareMsg.url})`);
    }
  };

  // Auto scroll to bottom of messages
  const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
    if (highlightedCommentId) return;

    if (scrollContainerRef.current) {
      const el = scrollContainerRef.current;
      if (behavior === "instant" || behavior === "auto") {
        el.scrollTop = el.scrollHeight;
      } else {
        el.scrollTo({
          top: el.scrollHeight,
          behavior: "smooth",
        });
      }
    }

    try {
      messagesEndRef.current?.scrollIntoView({ behavior, block: "end" });
    } catch {
      // fallback
    }
  }, [highlightedCommentId]);

  // Listen to open requests from navbar / custom event
  useEffect(() => {
    const handleOpenCustom = () => setIsOpen(true);
    window.addEventListener("open-live-chat", handleOpenCustom);
    window.addEventListener("open-community-chat", handleOpenCustom);

    return () => {
      window.removeEventListener("open-live-chat", handleOpenCustom);
      window.removeEventListener("open-community-chat", handleOpenCustom);
    };
  }, []);

  // Close chat or modals on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (deletingMsgId) {
          setDeletingMsgId(null);
        } else if (activeShareMsg) {
          setActiveShareMsg(null);
        } else if (isOpen) {
          setIsOpen(false);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeShareMsg, deletingMsgId]);

  // Fetch messages & subscribe to Supabase Realtime
  useEffect(() => {
    async function init() {
      if (!isSupabaseConfigured || !supabase) {
        // Honest empty state — never fabricate messages or testimonials.
        setMessages([]);
        setLoading(false);
        return;
      }

      try {
        // Resolve session first so PKCE `?code=` or legacy `#access_token=` is
        // processed before stripping callback parameters from the URL bar.
        const {
          data: { session },
        } = await supabase.auth.getSession();
        stripAuthUrlArtifacts();

        const user = session?.user ?? (await supabase.auth.getUser()).data.user;
        setCurrentUser(user);

        // Only request columns that are safe to expose. `user_email` is
        // intentionally never selected. `is_admin` (server-stamped) is
        // preferred, but we fall back gracefully if the privacy migration has
        // not been applied yet so the guestbook never breaks.
        const columnsWithFlag =
          "id, user_id, user_name, user_avatar, is_admin, message, created_at";
        const columnsBase = "id, user_id, user_name, user_avatar, message, created_at";

        const query = (columns: string) =>
          supabase!
            .from("guestbook_messages")
            .select(columns)
            .order("created_at", { ascending: true })
            .limit(100);

        let { data, error } = await query(columnsWithFlag);
        if (error && /is_admin/i.test(error.message)) {
          ({ data, error } = await query(columnsBase));
        }

        if (error) {
          console.warn("Supabase guestbook fetch error:", error.message);
          setMessages([]);
        } else {
          setMessages((data as GuestbookMessage[] | null) ?? []);
        }
      } catch (err) {
        console.warn("Error initializing guestbook:", err);
        setMessages([]);
      } finally {
        setLoading(false);
      }

      const { data: authListener } = supabase.auth.onAuthStateChange(
        (event, session) => {
          setCurrentUser(session?.user ?? null);
          if (event === "SIGNED_IN" || event === "INITIAL_SESSION") {
            stripAuthUrlArtifacts();
          }
        }
      );

      const channel = supabase
        .channel("guestbook_widget_realtime")
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "guestbook_messages" },
          (payload) => {
            const newMsg = payload.new as GuestbookMessage;
            setMessages((prev) => [
              ...prev.filter((m) => m.id !== newMsg.id),
              newMsg,
            ]);
            setTimeout(() => scrollToBottom("smooth"), 60);
          }
        )
        .on(
          "postgres_changes",
          { event: "DELETE", schema: "public", table: "guestbook_messages" },
          (payload) => {
            const deletedId = payload.old.id;
            setMessages((prev) => prev.filter((m) => m.id !== deletedId));
          }
        )
        .subscribe();

      return () => {
        authListener.subscription.unsubscribe();
        supabase?.removeChannel(channel);
      };
    }

    init();
  }, [scrollToBottom]);

  // Multi-stage auto-scroll when chat is opened
  useEffect(() => {
    if (isOpen) {
      if (!highlightedCommentId) {
        justOpenedRef.current = true;
        // Immediate jump before animation finishes to place scroll at bottom
        scrollToBottom("auto");

        const t1 = setTimeout(() => scrollToBottom("auto"), 60);
        const t2 = setTimeout(() => scrollToBottom("auto"), 180);
        const t3 = setTimeout(() => scrollToBottom("smooth"), 360);
        const t4 = setTimeout(() => {
          scrollToBottom("smooth");
          justOpenedRef.current = false;
        }, 700);

        return () => {
          clearTimeout(t1);
          clearTimeout(t2);
          clearTimeout(t3);
          clearTimeout(t4);
        };
      }
    } else {
      justOpenedRef.current = false;
    }
  }, [isOpen, highlightedCommentId, scrollToBottom]);

  // Scroll to bottom when messages finish initial loading
  useEffect(() => {
    if (isOpen && !loading && !highlightedCommentId) {
      scrollToBottom("auto");
      const t1 = setTimeout(() => scrollToBottom("auto"), 60);
      const t2 = setTimeout(() => scrollToBottom("smooth"), 300);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [isOpen, loading, highlightedCommentId, scrollToBottom]);

  // ResizeObserver to keep viewport anchored to bottom when content or container dimensions change
  useEffect(() => {
    if (!isOpen) return;

    const contentEl = messagesContentRef.current;
    const containerEl = scrollContainerRef.current;
    if (!contentEl || !containerEl) return;

    let rafId: number | null = null;

    const handleResize = () => {
      if (highlightedCommentId) return;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!containerEl) return;
        const distanceFromBottom =
          containerEl.scrollHeight - containerEl.scrollTop - containerEl.clientHeight;
        const isNearBottom = distanceFromBottom < 160;

        if (justOpenedRef.current) {
          containerEl.scrollTop = containerEl.scrollHeight;
        } else if (isNearBottom) {
          containerEl.scrollTop = containerEl.scrollHeight;
        }
      });
    };

    const observer = new ResizeObserver(handleResize);
    observer.observe(contentEl);
    observer.observe(containerEl);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isOpen, highlightedCommentId]);

  const handleOAuthSignIn = async (provider: "github" | "google") => {
    if (!isSupabaseConfigured || !supabase) {
      setErrorMsg("Supabase keys are not configured yet.");
      return;
    }

    try {
      const redirectUrl =
        typeof window !== "undefined"
          ? `${getCanonicalOrigin()}${window.location.pathname}`
          : `${SITE_URL}/`;

      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: redirectUrl,
        },
      });
      if (error) throw error;
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to sign in. Please try again.");
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setCurrentUser(null);
  };

  const handleSubmitMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed || submitting) return;

    if (!currentUser) {
      setErrorMsg("Please sign in first.");
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    const userName =
      currentUser.user_metadata?.full_name ||
      currentUser.user_metadata?.name ||
      currentUser.user_metadata?.user_name ||
      "Anonymous User";

    const userAvatar =
      currentUser.user_metadata?.avatar_url ||
      currentUser.user_metadata?.picture ||
      null;

    const userEmail = currentUser.email;

    const repliedRootId = replyingTo?.rootId || replyingTo?.id;
    let messagePayload = trimmed;
    if (replyingTo) {
      messagePayload = JSON.stringify({
        type: "rich",
        text: trimmed,
        replyTo: replyingTo,
      });
    }

    const triggerTelegramNotify = (textToSend: string) => {
      fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName: userName,
          senderEmail: userEmail || "",
          message: textToSend,
          isReply: Boolean(repliedRootId),
        }),
      })
        .then(async (res) => {
          const data = await res.json();
          if (!data.success) {
            console.warn("Telegram notification warning:", data);
          }
        })
        .catch((e) => console.warn("Telegram notification network warning:", e));
    };

    const readableText = trimmed || "New message";

    if (!isSupabaseConfigured || !supabase) {
      const demoMsg: GuestbookMessage = {
        id: "demo-" + Date.now(),
        user_id: currentUser.id || "demo-user",
        user_name: userName,
        user_avatar: userAvatar,
        message: messagePayload,
        created_at: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, demoMsg]);
      if (repliedRootId) {
        setExpandedThreads((prev) => ({ ...prev, [repliedRootId]: true }));
      }
      setInputText("");
      setReplyingTo(null);
      setSubmitting(false);
      setTimeout(() => scrollToBottom("smooth"), 50);
      setTimeout(() => scrollToBottom("smooth"), 200);

      // Trigger Telegram notification even in demo mode
      triggerTelegramNotify(readableText);
      return;
    }

    try {
      const { error } = await supabase.from("guestbook_messages").insert([
        {
          user_id: currentUser.id,
          user_name: userName,
          user_avatar: userAvatar,
          // user_email is intentionally NOT sent. It is derived server-side
          // (see the `stamp_message_admin_flag` trigger) purely into a boolean
          // `is_admin` flag, so visitor emails never reach the public table.
          message: messagePayload,
        },
      ]);

      if (error) throw error;

      // Trigger Telegram notification
      triggerTelegramNotify(readableText);

      if (repliedRootId) {
        setExpandedThreads((prev) => ({ ...prev, [repliedRootId]: true }));
      }
      setInputText("");
      setReplyingTo(null);
      setTimeout(() => scrollToBottom("smooth"), 50);
      setTimeout(() => scrollToBottom("smooth"), 200);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to post message.");
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDeleteMessage = async (id: string) => {
    setDeletingMsgId(null);

    // Optimistically remove from state
    setMessages((prev) => prev.filter((m) => m.id !== id));

    // If it's a simulated or mock message, no database call needed
    if (!isSupabaseConfigured || !supabase || id.startsWith("mock-") || id.startsWith("demo-")) {
      return;
    }

    try {
      const { error } = await supabase
        .from("guestbook_messages")
        .delete()
        .eq("id", id);

      if (error) {
        console.error("Supabase delete error:", error.message);
        setErrorMsg("Failed to delete message: " + error.message);
      }
    } catch (err: unknown) {
      console.error("Failed to delete:", err);
      setErrorMsg("Failed to delete: " + (err instanceof Error ? err.message : "Error"));
    }
  };

  const isUserAdmin = currentUser?.email?.toLowerCase().trim() === ADMIN_EMAIL;

  const renderSingleMessage = (
    msg: GuestbookMessage,
    isReplyChild = false,
    rootParentId?: string
  ) => {
    // Admin flag is stamped server-side (trigger) — no email is read here.
    const isAuthorAdmin = Boolean(msg.is_admin);

    const currentUserId = currentUser?.id ? String(currentUser.id) : "";
    const msgUserId = msg.user_id ? String(msg.user_id) : "";

    // Authorship is keyed strictly on the Auth UID. Display names and emails
    // are never used for identity (avoids collisions and keeps emails private).
    const isMe = Boolean(
      currentUser && currentUserId && msgUserId && currentUserId === msgUserId
    );
    const canDelete = isUserAdmin || isMe;
    const parsed = parseMessageContent(msg.message);
    const isLiked = userLikedSet.has(msg.id);
    const likeCount = likesMap[msg.id] || 0;
    const isHighlighted = highlightedCommentId === msg.id;

    const isProfileHovered = hoveredProfileMsgId === msg.id;
    const userCommentCount = messages.filter((m) => {
      if (msg.user_id && m.user_id) return String(m.user_id) === String(msg.user_id);
      return false;
    }).length;

    return (
      <motion.div
        key={msg.id}
        id={`comment-${msg.id}`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className={`flex w-full ${
          isMe ? "justify-end" : "justify-start"
        } items-start gap-2.5 group scroll-mt-6 ${isProfileHovered ? "z-30 relative" : "relative"}`}
      >
        {/* Avatar (Left side for other participants) */}
        {!isMe && (
          <div
            className="relative shrink-0 mt-1 cursor-pointer"
            onMouseEnter={() => setHoveredProfileMsgId(msg.id)}
            onMouseLeave={() => setHoveredProfileMsgId(null)}
          >
            {msg.user_avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={msg.user_avatar}
                alt={msg.user_name}
                className={`${isReplyChild ? "w-6 h-6" : "w-7 h-7"} rounded-full object-cover border border-neutral-200 shadow-xs hover:ring-2 hover:ring-black/20 transition-all`}
              />
            ) : (
              <div
                className={`${isReplyChild ? "w-6 h-6 text-[9px]" : "w-7 h-7 text-[10px]"} rounded-full ${
                  isAuthorAdmin ? "bg-neutral-900 text-white" : "bg-neutral-200 text-neutral-700"
                } font-bold flex items-center justify-center shadow-xs hover:ring-2 hover:ring-black/20 transition-all`}
              >
                {(msg.user_name || "U")[0].toUpperCase()}
              </div>
            )}

            <AnimatePresence>
              {isProfileHovered && (
                <ProfileHoverCard
                  name={msg.user_name}
                  avatar={msg.user_avatar}
                  isAuthor={isAuthorAdmin}
                  createdAt={msg.created_at}
                  commentCount={userCommentCount}
                  alignRight={false}
                />
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Bubble & Metadata Column */}
        <div
          className={`flex flex-col ${
            isMe ? "items-end" : "items-start"
          } ${isReplyChild ? "max-w-[88%] sm:max-w-[84%]" : "max-w-[82%] sm:max-w-[78%]"} min-w-0`}
        >
          {/* Header: Name, Badge, Time & Delete */}
          <div
            className={`flex items-center gap-1.5 mb-1 px-1 text-[10px] text-neutral-400 ${
              isMe ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <span
              onMouseEnter={() => setHoveredProfileMsgId(msg.id)}
              onMouseLeave={() => setHoveredProfileMsgId(null)}
              className={`font-semibold truncate max-w-[140px] cursor-pointer hover:underline ${
                isMe ? "text-neutral-900 font-bold" : "text-neutral-800"
              }`}
            >
              {isMe ? "You" : msg.user_name}
            </span>

            {isAuthorAdmin && (
              <span className="px-1.5 py-0.2 rounded text-[8px] font-mono uppercase bg-neutral-900 text-white font-medium tracking-wider">
                Author
              </span>
            )}

            {isHighlighted && (
              <span className="px-1.5 py-0.2 rounded text-[8px] font-mono uppercase bg-black text-white font-bold tracking-wider animate-pulse">
                Shared
              </span>
            )}

            <span className="text-neutral-300">·</span>

            <span className="font-mono text-[9px] text-neutral-400">
              {formatRelativeTime(msg.created_at)}
            </span>

            {canDelete && (
              <button
                onClick={() => setDeletingMsgId(msg.id)}
                className="opacity-0 group-hover:opacity-100 p-0.5 text-neutral-400 hover:text-rose-500 transition-opacity cursor-pointer ml-0.5"
                title="Delete message"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Speech Bubble (tightly hugs content width) */}
          <div
            className={`w-fit max-w-full px-3.5 py-2.5 shadow-xs transition-all duration-700 ${
              isHighlighted
                ? "ring-2 ring-black shadow-[0_0_25px_rgba(0,0,0,0.25)] scale-[1.03]"
                : ""
            } ${
              isMe
                ? "bg-neutral-950 text-white rounded-2xl rounded-tr-xs border border-neutral-800 shadow-sm"
                : isAuthorAdmin
                ? "bg-white text-neutral-900 rounded-2xl rounded-tl-xs border border-neutral-300 shadow-xs ring-1 ring-black/[0.04]"
                : "bg-white text-neutral-800 rounded-2xl rounded-tl-xs border border-neutral-200/80 shadow-xs"
            }`}
          >
            {/* Quoted Reply Preview */}
            {parsed.replyTo && (
              <div
                className={`mb-2 px-2.5 py-1.5 rounded-lg text-[10.5px] border-l-2 ${
                  isMe
                    ? "bg-white/10 text-neutral-200 border-white/60"
                    : "bg-neutral-100 text-neutral-700 border-neutral-400"
                }`}
              >
                <p className={`font-semibold text-[9.5px] ${isMe ? "text-white" : "text-neutral-900"}`}>
                  @{parsed.replyTo.userName}
                </p>
                <p className="line-clamp-1 opacity-80">{parsed.replyTo.text}</p>
              </div>
            )}

            {/* GIF Sticker */}
            {parsed.gifUrl && (
              <div className="my-1 rounded-xl overflow-hidden max-w-[200px] max-h-[160px] bg-neutral-100/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={parsed.gifUrl}
                  alt="GIF sticker"
                  className="w-full h-auto object-cover rounded-xl"
                  loading="lazy"
                  onLoad={() => {
                    if (highlightedCommentId) return;
                    if (scrollContainerRef.current) {
                      const el = scrollContainerRef.current;
                      if (justOpenedRef.current || el.scrollHeight - el.scrollTop - el.clientHeight < 200) {
                        el.scrollTop = el.scrollHeight;
                      }
                    }
                  }}
                />
              </div>
            )}

            {/* Message Text */}
            {parsed.text && (
              <p
                className={`text-[12.5px] leading-relaxed break-words whitespace-pre-wrap font-sans select-text ${
                  isMe ? "text-neutral-100" : "text-neutral-800"
                }`}
              >
                {parsed.text}
              </p>
            )}
          </div>

          {/* Action Footer below bubble: Like, Reply, Share */}
          <div
            className={`flex items-center gap-2.5 mt-1.5 px-1 text-[10px] text-neutral-400 ${
              isMe ? "flex-row-reverse" : "flex-row"
            }`}
          >
            {/* Like button */}
            <button
              type="button"
              onClick={() => handleToggleLike(msg.id)}
              className={`flex items-center gap-1 transition-all cursor-pointer ${
                isLiked ? "text-rose-500 font-semibold" : "hover:text-rose-500 text-neutral-400"
              }`}
              title={isLiked ? "Unlike" : "Like"}
            >
              <Heart className={`w-3 h-3 ${isLiked ? "fill-rose-500 text-rose-500" : ""}`} />
              <span>{likeCount > 0 ? likeCount : "Like"}</span>
            </button>

            <span className="text-neutral-300">·</span>

            {/* Reply button */}
            <button
              type="button"
              onClick={() => handleStartReply(msg, parsed, rootParentId || msg.id)}
              className="hover:text-neutral-900 transition-colors cursor-pointer flex items-center gap-1"
              title="Reply to message"
            >
              <Reply className="w-2.5 h-2.5" />
              <span>Reply</span>
            </button>

            <span className="text-neutral-300">·</span>

            {/* Share button */}
            <button
              type="button"
              onClick={() => handleShareMessage(msg, parsed)}
              className="hover:text-neutral-900 transition-colors cursor-pointer flex items-center gap-1"
              title="Share message"
            >
              <Share2 className="w-2.5 h-2.5" />
              <span>Share</span>
            </button>
          </div>
        </div>

        {/* Avatar (Right side for current user) */}
        {isMe && (
          <div
            className="relative shrink-0 mt-1 cursor-pointer"
            onMouseEnter={() => setHoveredProfileMsgId(msg.id)}
            onMouseLeave={() => setHoveredProfileMsgId(null)}
          >
            {msg.user_avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={msg.user_avatar}
                alt={msg.user_name}
                className={`${isReplyChild ? "w-6 h-6" : "w-7 h-7"} rounded-full object-cover border border-neutral-200 shadow-xs hover:ring-2 hover:ring-black/20 transition-all`}
              />
            ) : (
              <div
                className={`${isReplyChild ? "w-6 h-6 text-[9px]" : "w-7 h-7 text-[10px]"} rounded-full bg-neutral-900 text-white font-bold flex items-center justify-center shadow-xs border border-white/20 hover:ring-2 hover:ring-black/20 transition-all`}
              >
                {(msg.user_name || "U")[0].toUpperCase()}
              </div>
            )}

            <AnimatePresence>
              {isProfileHovered && (
                <ProfileHoverCard
                  name={msg.user_name}
                  avatar={msg.user_avatar}
                  isAuthor={isAuthorAdmin}
                  createdAt={msg.created_at}
                  commentCount={userCommentCount}
                  alignRight={true}
                />
              )}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <>
      {/* ─── Floating Trigger Button (Bottom Right) with Magnetic Pull ─── */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[80]">
        <MagneticButton strength={0.3} onClick={() => setIsOpen(!isOpen)}>
          <motion.div
            id="live-chat-btn"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: EASE_OUT_BACK, delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full bg-[#0a0a0a] text-white shadow-[0_8px_30px_rgba(0,0,0,0.35)] border border-white/10 hover:border-white/20 transition-all cursor-pointer group backdrop-blur-md"
            aria-label="Toggle Live Chat"
          >
            <span className="text-xs font-mono tracking-wide font-medium flex items-center justify-center sm:gap-2">
              {isOpen ? (
                <X className="w-5 h-5 sm:w-3.5 sm:h-3.5 text-neutral-300 group-hover:text-white transition-colors" />
              ) : (
                <MessageSquare className="w-5 h-5 sm:w-3.5 sm:h-3.5 text-neutral-300 group-hover:text-white transition-colors" />
              )}
              <span className="hidden sm:inline">{isOpen ? "Close Chat" : "Live Chat"}</span>
            </span>
          </motion.div>
        </MagneticButton>
      </div>

      {/* ─── Floating Chat Popup Window (Bottom Right) ─── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.95 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            data-lenis-prevent
            className="chat-popup-window fixed bottom-20 right-4 sm:right-6 max-sm:inset-x-2 max-sm:bottom-2 max-sm:right-2 max-sm:w-auto max-sm:h-[82dvh] max-sm:max-h-[calc(100dvh-1rem)] max-sm:rounded-2xl z-[85] w-[calc(100vw-2rem)] sm:w-[410px] h-[580px] max-h-[calc(100dvh-6.5rem)] flex flex-col bg-white/95 backdrop-blur-xl rounded-3xl border border-black/10 shadow-[0_25px_60px_rgba(0,0,0,0.2)] overflow-hidden"
          >
            {/* Window Header */}
            <div className="p-3.5 px-4 bg-neutral-900 text-white flex items-center justify-between shrink-0 border-b border-white/10">
              {currentUser ? (
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="relative shrink-0">
                    {currentUser.user_metadata?.avatar_url || currentUser.user_metadata?.picture ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={currentUser.user_metadata?.avatar_url || currentUser.user_metadata?.picture}
                        alt="Profile"
                        className="w-8 h-8 rounded-full object-cover border border-white/20"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-white text-black font-bold flex items-center justify-center text-xs">
                        {(currentUser.user_metadata?.name || currentUser.user_metadata?.full_name || "U")[0].toUpperCase()}
                      </div>
                    )}
                    <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-black border border-neutral-900" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-white truncate leading-tight">
                      {currentUser.user_metadata?.name || currentUser.user_metadata?.full_name || "User"}
                    </h3>
                    <p className="text-[10px] text-neutral-400 font-mono">
                      Active in Live Chat
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2.5 min-w-0">
                  <MessageSquare className="w-4 h-4 text-neutral-400 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-xs font-display font-bold tracking-wider uppercase text-neutral-100 flex items-center gap-1.5">
                      Live Chat
                    </h3>
                    <p className="text-[10px] text-neutral-400 font-mono truncate">
                      {messages.length} messages · Public &amp; Real-time
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-1.5 shrink-0">
                {currentUser && (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="px-2.5 py-1 text-[10px] font-mono text-neutral-300 hover:text-rose-400 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                    title="Logout"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>Logout</span>
                  </button>
                )}

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  title="Close chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mobile-Only Pinned Announcement Banner */}
            <AnimatePresence>
              {!isPinnedDismissed && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="md:hidden shrink-0 overflow-hidden bg-white border-b border-neutral-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
                >
                  <div className="p-2.5 px-3 flex items-start gap-2.5">
                    {/* Pin Icon Badge */}
                    <div className="w-6 h-6 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-800 shrink-0 mt-0.5 border border-neutral-200/70">
                      <Pin className="w-3.5 h-3.5 fill-neutral-800 -rotate-45" />
                    </div>

                    {/* Announcement Content */}
                    <div className="flex-1 min-w-0 pr-1">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[9.5px] font-mono tracking-wider text-neutral-500 uppercase font-semibold">
                          PINNED MESSAGE
                        </span>
                        <span className="text-[7.5px] font-mono px-1 py-0.2 rounded bg-black text-white font-semibold">
                          AUTHOR
                        </span>
                      </div>
                      <p className="text-[11px] text-neutral-800 leading-snug font-medium">
                        For the best experience, view this portfolio on a <span className="font-bold text-black">desktop or laptop</span> 💻✨
                      </p>
                    </div>

                    {/* Dismiss Button */}
                    <button
                      type="button"
                      onClick={() => setIsPinnedDismissed(true)}
                      className="p-1 text-neutral-400 hover:text-neutral-800 hover:bg-neutral-100 rounded-md transition-colors shrink-0 cursor-pointer"
                      title="Dismiss announcement"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Messages Stream (Scrollable) */}
            <div
              ref={scrollContainerRef}
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              className="flex-1 min-h-0 overflow-y-auto p-4 bg-[#FBFBFB] overscroll-contain"
              style={{ touchAction: "pan-y" }}
            >
              <div ref={messagesContentRef} className="space-y-3">
                {loading ? (
                  <div className="py-12 flex flex-col items-center justify-center text-neutral-400 gap-2">
                    <Loader2 className="w-5 h-5 animate-spin text-neutral-700" />
                    <span className="text-[11px] font-mono">Syncing messages...</span>
                  </div>
                ) : messages.length === 0 ? (
                  <div className="py-12 flex flex-col items-center justify-center text-center p-6 text-neutral-400">
                    <Sparkles className="w-8 h-8 text-neutral-300 mb-2" />
                    <p className="text-xs font-medium text-neutral-700">No messages yet</p>
                    <p className="text-[11px] text-neutral-400 mt-1">Be the first to say hi!</p>
                  </div>
                ) : (
                  rootMessages.map((rootMsg) => {
                    const replies = repliesByRootId.get(rootMsg.id) || [];
                    const repliesCount = replies.length;
                    const isExpanded = Boolean(expandedThreads[rootMsg.id]);

                    return (
                      <div key={rootMsg.id} className="space-y-1">
                        {/* Main Root Comment */}
                        {renderSingleMessage(rootMsg, false, rootMsg.id)}

                        {/* TikTok / IG Style Expand/Collapse Replies Button */}
                        {repliesCount > 0 && (
                          <div className="pl-9 sm:pl-10 pt-0.5">
                            <div className="flex items-center gap-2">
                              <div className="w-5 sm:w-6 h-px bg-neutral-300 shrink-0" />
                              <button
                                type="button"
                                onClick={() => toggleThread(rootMsg.id)}
                                className="text-[11px] font-semibold text-neutral-500 hover:text-neutral-900 flex items-center gap-1.5 transition-colors cursor-pointer group py-0.5"
                              >
                                <CornerDownRight className="w-3 h-3 text-neutral-400 group-hover:text-neutral-900 transition-colors shrink-0" />
                                <span>
                                  {isExpanded
                                    ? "Hide replies"
                                    : `View ${repliesCount} ${repliesCount > 1 ? "replies" : "reply"}`}
                                </span>
                                <ChevronDown
                                  className={`w-3 h-3 transition-transform duration-200 shrink-0 ${
                                    isExpanded ? "rotate-180" : ""
                                  }`}
                                />
                              </button>
                            </div>

                            {/* Expanded Thread Container */}
                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.25, ease: "easeInOut" }}
                                  className="mt-2 pl-3 sm:pl-4 border-l-2 border-neutral-200 space-y-2.5"
                                >
                                  {replies.map((replyMsg) =>
                                    renderSingleMessage(replyMsg, true, rootMsg.id)
                                  )}

                                  {/* Collapse button at bottom of thread */}
                                  <div className="pt-1 pb-0.5 flex items-center gap-2">
                                    <div className="w-4 h-px bg-neutral-300 shrink-0" />
                                    <button
                                      type="button"
                                      onClick={() => toggleThread(rootMsg.id)}
                                      className="text-[10px] font-medium text-neutral-400 hover:text-neutral-700 flex items-center gap-1 transition-colors cursor-pointer"
                                    >
                                      <span>Hide replies</span>
                                      <ChevronDown className="w-2.5 h-2.5 rotate-180" />
                                    </button>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Window Footer (Auth / Input Form) */}
            <div className="p-3.5 bg-white border-t border-black/8 shrink-0">
              {!currentUser ? (
                <div className="text-center py-2 space-y-2">
                  <p className="text-[11px] text-neutral-500 font-medium">
                    Sign in with an authentic account to chat
                  </p>

                  <div className="space-y-2">
                    <button
                      onClick={() => handleOAuthSignIn("google")}
                      className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-800 text-xs font-medium shadow-xs transition-all active:scale-[0.98] cursor-pointer"
                    >
                      <GoogleIcon className="w-4 h-4" />
                      <span>Continue with Google</span>
                    </button>

                    <button
                      onClick={() => handleOAuthSignIn("github")}
                      className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl bg-neutral-900 hover:bg-black text-white text-xs font-medium shadow-sm transition-all active:scale-[0.98] cursor-pointer"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>Continue with GitHub</span>
                    </button>
                  </div>

                  <p className="text-[10px] text-neutral-400 pt-1">
                    Your email is never stored or shown publicly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitMessage} className="space-y-2">
                  {/* Quoting banner */}
                  {replyingTo && (
                    <div className="flex items-center justify-between px-3 py-1.5 bg-neutral-100 rounded-xl text-xs text-neutral-700 border-l-2 border-neutral-900">
                      <div className="flex items-center gap-1.5 truncate">
                        <Reply className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                        <span className="font-semibold text-neutral-900">@{replyingTo.userName}:</span>
                        <span className="text-neutral-500 truncate max-w-[190px]">{replyingTo.text}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setReplyingTo(null)}
                        className="p-1 text-neutral-400 hover:text-neutral-700 transition-colors ml-1 cursor-pointer"
                        title="Cancel reply"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Input Bar */}
                  <div className="flex items-end gap-2 pt-0.5">
                    {/* Middle: Auto-expanding Textarea */}
                    <div className="relative flex-1 min-w-0">
                      <textarea
                        ref={textareaRef}
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value.slice(0, 300))}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSubmitMessage();
                          }
                        }}
                        placeholder={replyingTo ? `Replying to @${replyingTo.userName}...` : "Type a message..."}
                        rows={1}
                        className="w-full text-xs py-2.5 px-3.5 bg-neutral-100 rounded-2xl border border-neutral-200 focus:border-neutral-900 focus:bg-white focus:outline-none transition-all resize-none text-neutral-900 placeholder:text-neutral-400 max-h-24 leading-relaxed overflow-y-auto block"
                      />
                    </div>

                    {/* Far Right: Circular Send Button */}
                    <button
                      type="submit"
                      disabled={submitting || !inputText.trim()}
                      className="p-2.5 rounded-full bg-neutral-900 text-white hover:bg-black disabled:bg-neutral-200 disabled:text-neutral-400 transition-all shadow-xs shrink-0 cursor-pointer disabled:cursor-not-allowed mb-0.5 active:scale-95 flex items-center justify-center"
                      title="Send message"
                    >
                      {submitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {errorMsg && (
                    <p className="text-[10px] text-rose-500 px-1">{errorMsg}</p>
                  )}
                </form>
              )}
            </div>

            {/* Custom In-Widget Delete Confirmation Modal */}
            <AnimatePresence>
              {deletingMsgId && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setDeletingMsgId(null)}
                  className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 8 }}
                    transition={{ type: "spring", stiffness: 380, damping: 26 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-[280px] sm:max-w-[300px] bg-neutral-900 border border-white/10 text-white rounded-2xl p-5 shadow-2xl flex flex-col items-center text-center"
                  >
                    <div className="w-11 h-11 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mb-3">
                      <Trash2 className="w-5 h-5" />
                    </div>

                    <h3 className="text-sm font-semibold text-white mb-1">
                      Delete Message?
                    </h3>

                    {(() => {
                      const target = messages.find((m) => m.id === deletingMsgId);
                      const parsed = target ? parseMessageContent(target.message) : null;
                      const textPreview = parsed?.text || (parsed?.gifUrl ? "GIF Sticker" : "");
                      return textPreview ? (
                        <div className="w-full p-2 mb-3 bg-neutral-800/80 rounded-xl border border-white/5 text-[11px] text-neutral-300 italic line-clamp-2">
                          &ldquo;{textPreview}&rdquo;
                        </div>
                      ) : null;
                    })()}

                    <p className="text-xs text-neutral-400 mb-5 leading-relaxed">
                      This action cannot be undone. Are you sure you want to permanently remove this message?
                    </p>

                    <div className="flex items-center gap-2.5 w-full">
                      <button
                        type="button"
                        onClick={() => setDeletingMsgId(null)}
                        className="flex-1 px-3.5 py-2 text-xs font-medium text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 rounded-xl transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => confirmDeleteMessage(deletingMsgId)}
                        className="flex-1 px-3.5 py-2 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-xl transition-all shadow-md shadow-rose-600/30 cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Share Modal / Bottom Sheet ─── */}
      <AnimatePresence>
        {activeShareMsg && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveShareMsg(null)}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-sm bg-white rounded-3xl p-5 border border-neutral-200 shadow-2xl z-10 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center">
                    <Share2 className="w-4 h-4 text-neutral-800" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider font-mono">Share Comment</h4>
                    <p className="text-[10px] text-neutral-500">Choose a platform to share this quote</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveShareMsg(null)}
                  className="p-1.5 rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Message preview snippet */}
              <div className="p-3 bg-neutral-50 rounded-2xl text-xs text-neutral-600 border border-neutral-200/60 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-neutral-900 block text-[11px]">
                    @{activeShareMsg.userName}
                  </span>
                  <span className="text-[9px] font-mono text-neutral-600 bg-neutral-100 px-2 py-0.5 rounded-full border border-neutral-300/60 font-medium">
                    Direct Link
                  </span>
                </div>
                <p className="line-clamp-2 italic text-neutral-700 text-[11.5px] leading-relaxed">&ldquo;{activeShareMsg.text}&rdquo;</p>
              </div>

              {/* Share Channels */}
              <div className="grid grid-cols-2 gap-2 text-xs font-medium">
                {/* 1. Copy Link */}
                <button
                  type="button"
                  onClick={() => handleCopyShareLink(activeShareMsg.url)}
                  className="flex items-center justify-center gap-2 p-2.5 rounded-xl border border-neutral-200 hover:bg-neutral-50 transition-all text-neutral-800 cursor-pointer shadow-2xs active:scale-[0.98]"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-black" /> : <Copy className="w-3.5 h-3.5 text-neutral-600" />}
                  <span>{copiedLink ? "Copied!" : "Copy Link"}</span>
                </button>

                {/* 2. WhatsApp */}
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`"${activeShareMsg.text}" — @${activeShareMsg.userName}\n\nView on FORVALA:\n${activeShareMsg.url}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#25D366] text-white hover:bg-[#20ba59] transition-all cursor-pointer font-medium shadow-xs active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>

                {/* 3. Instagram */}
                <button
                  type="button"
                  onClick={handleShareInstagram}
                  className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-black text-white hover:bg-neutral-800 transition-all cursor-pointer font-medium shadow-xs active:scale-[0.98]"
                >
                  {copiedInstagram ? <Check className="w-3.5 h-3.5" /> : <InstagramIcon className="w-3.5 h-3.5" />}
                  <span>{copiedInstagram ? "Copied! Open IG" : "Instagram"}</span>
                </button>

                {/* 4. Twitter / X */}
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`"${activeShareMsg.text}" — @${activeShareMsg.userName}`)}&url=${encodeURIComponent(activeShareMsg.url)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-black text-white hover:bg-neutral-800 transition-all cursor-pointer font-medium shadow-xs active:scale-[0.98]"
                >
                  <TwitterXIcon className="w-3.5 h-3.5" />
                  <span>Twitter / X</span>
                </a>

                {/* 5. Telegram */}
                <a
                  href={`https://t.me/share/url?url=${encodeURIComponent(activeShareMsg.url)}&text=${encodeURIComponent(`"${activeShareMsg.text}" — @${activeShareMsg.userName}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#0088cc] text-white hover:bg-[#0077b5] transition-all cursor-pointer font-medium shadow-xs active:scale-[0.98]"
                >
                  <TelegramIcon className="w-3.5 h-3.5" />
                  <span>Telegram</span>
                </a>

                {/* 6. Native Share Sheet (HP / Device) */}
                <button
                  type="button"
                  onClick={handleNativeDeviceShare}
                  className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-all cursor-pointer font-medium shadow-2xs active:scale-[0.98]"
                >
                  <Smartphone className="w-3.5 h-3.5 text-neutral-700" />
                  <span>Lainnya (HP)</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
