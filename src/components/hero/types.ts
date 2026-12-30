import { User } from "@supabase/supabase-js";

export const SPEECH_MESSAGES = [
  (name: string) => `Hey ${name}! Glad you're here`,
  (name: string) => `Curious about my web and automation projects? Take a look around`,
  (name: string) => `Feel free to comment in the live chat`,
  (name: string) => `Seen the projects below? Let me know your thoughts`,
];

export const BUBBLE_POSITIONS = [
  {
    className: "top-[28%] right-[72%] origin-right",
    tailClassName: "-bottom-1.5 right-4 border-r border-b",
  },
  {
    className: "top-[16%] left-[70%] origin-left",
    tailClassName: "-bottom-1.5 left-4 border-l border-b",
  },
  {
    className: "top-[15%] right-[70%] origin-right",
    tailClassName: "-bottom-1.5 right-4 border-r border-b",
  },
  {
    className: "top-[4%] left-[22%] origin-bottom",
    tailClassName: "-bottom-1.5 left-1/2 -translate-x-1/2 border-r border-b",
  },
  {
    className: "top-[42%] right-[74%] origin-right",
    tailClassName: "-bottom-1.5 right-5 border-r border-b",
  },
  {
    className: "top-[27%] left-[73%] origin-left",
    tailClassName: "-bottom-1.5 left-4 border-l border-b",
  },
  {
    className: "top-[23%] right-[71%] origin-right",
    tailClassName: "-bottom-1.5 right-4 border-r border-b",
  },
  {
    className: "top-[31%] left-[72%] origin-left",
    tailClassName: "-bottom-1.5 left-4 border-l border-b",
  },
  {
    className: "top-[20%] right-[69%] origin-right",
    tailClassName: "-bottom-1.5 right-4 border-r border-b",
  },
  {
    className: "top-[25%] left-[73%] origin-left",
    tailClassName: "-bottom-1.5 left-4 border-l border-b",
  },
  {
    className: "top-[19%] right-[69%] origin-right",
    tailClassName: "-bottom-1.5 right-4 border-r border-b",
  },
];

export function getUserFirstName(user: User | null): string {
  const rawName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.user_metadata?.user_name ||
    "Friend";
  return rawName.trim().split(" ")[0] || "Friend";
}
