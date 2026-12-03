type PlayroomModule = typeof import("playroomkit") & {
  Multiplayer?: {
    reset?: () => void;
  };
};

export const loadPlayroomKit = async (): Promise<PlayroomModule> => {
  return await import("playroomkit");
};

export const getPlayroomGameId = () =>
  process.env.NEXT_PUBLIC_PLAYROOM_GAME_ID || "suspect-realtime-vote";

export const getPlayroomConnectionError = (error: unknown, fallback: string) => {
  const message = error instanceof Error ? error.message : String(error);

  if (/QUOTA_EXCEEDED|Daily Quota Exceeded/i.test(message)) {
    return "투표 서비스의 일일 사용 한도를 초과했습니다. 관리자에게 문의해 주세요.";
  }

  return fallback;
};

export const withPlayroomTimeout = async <T,>(
  promise: Promise<T>,
  ms: number
) => {
  return await Promise.race<T>([
    promise,
    new Promise<T>((_, reject) => {
      window.setTimeout(() => reject(new Error("TIMEOUT")), ms);
    }),
  ]);
};

export const getPlayroomVoteStateKey = () => "suspect-vote-choice";

export const getPlayroomVoteSuspectsStateKey = () => "suspect-vote-suspects";

export const getPlayroomVoteLockedStateKey = () => "suspect-vote-locked";

export const getPlayroomVoteJoinUrl = (origin: string, roomCode: string) => {
  return `${origin}/scenarios/vote?room=${encodeURIComponent(roomCode)}`;
};

export const clearPlayroomRoomHash = () => {
  if (typeof window === "undefined") {
    return;
  }

  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) {
    return;
  }

  const params = new URLSearchParams(hash);
  params.delete("r");

  const nextHash = params.toString();
  const nextUrl = `${window.location.pathname}${window.location.search}${
    nextHash ? `#${nextHash}` : ""
  }`;

  window.history.replaceState(null, "", nextUrl);
};
