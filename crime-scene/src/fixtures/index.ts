import type {
  ClueData,
  ClueScenarioType,
  InterrogationScenarioType,
  ScenarioSummary,
  TextScenarioType,
} from "@/types";
import { validateInterrogationPhases } from "@/features/interrogation/engine";
import { startUpSuspects, startUpVictim } from "./startup/suspects";
import { schoolSuspects, schoolVictim } from "./school/suspects";
import { jahayeonSuspects, jahayeonVictim } from "./jahayeon/suspects";
import { dureSuspects, dureVictim } from "./dure/suspects";
import { museumSuspects, museumVictim } from "./museum/suspects";
import { serialSuspects, serialVictims } from "./serial/suspects";
import { bluemoonSuspects, bluemoonVictim } from "./bluemoon/suspects";
import { mountainSuspects, mountainVictim } from "./mountain/suspects";
import { kpopSuspects, kpopVictim } from "./kpop/suspects";
import { novelistSuspects, novelistVictim } from "./novelist/suspects";
import { subwaySuspects, subwayVictim } from "./subway/suspects";
import { clubroomSuspects, clubroomVictim } from "./clubroom/suspects";
import { hotelSuspects, hotelVictim } from "./hotel/suspects";
import { ghostSuspect, ghostVictim } from "./ghost/suspects";
import { boxSuspects, boxVictim } from "./box/suspects";
import { paradeSuspects, paradeVictims } from "./parade/suspects";
import { psychicSuspects, psychicVictim } from "./psychic/suspects";
import { circusSuspects, circusVictim } from "./circus/suspects";
import { cruiseSuspects, cruiseVictims } from "./cruise/suspects";

type ScenarioDraft = Omit<ScenarioSummary, "gameType" | "isInDevelopment"> & {
  gameType: null;
  isInDevelopment: true;
};

const defineScenarioCatalog = <const T extends (ScenarioSummary | ScenarioDraft)[]>(
  catalog: T
) => catalog;

export const allScenarios = defineScenarioCatalog([
  {
    title: "스타트업 살인사건",
    englishTitle: "Murder at the Startup",
    creators: ["안민규"],
    backgroundImage: "/image/scenario/startup/startup-main.webp",
    id: "startup",
    isInDevelopment: false,
    histories: ["2023년 7월 정기모임", "2025년 4월 정기모임"],
    places: ["lounge", "office"],
    description: "IT 스타트업 '추러스'에서 발생한 살인사건",
    gameType: "CLUE",
    suspects: startUpSuspects,
    victims: [startUpVictim],
    color: "#3B4CCA",
  },
  {
    title: "와부고 살인사건",
    englishTitle: "Murder at the Wabu High School",
    creators: ["안민규"],
    gameType: "TEXT",
    emoji: "🏫",
    histories: ["2023년 10월 정기모임", "2024년 3월 OT", "2026년 9월 OT"],
    backgroundImage: "/image/scenario/school/school-main.webp",
    id: "school",
    isInDevelopment: false,
    places: ["2F", "3F"],
    description: "와부고등학교 교실에서 한 학생이 사망한 사건",
    suspects: schoolSuspects,
    victims: [schoolVictim],
    color: "#ef4444",
  },
  {
    title: "자하연 살인사건",
    englishTitle: "Murder at the Jahayeon Pond",
    creators: ["안민규"],
    gameType: "CLUE",
    backgroundImage: "/image/scenario/jahayeon/jahayeon-main.webp",
    id: "jahayeon",
    isInDevelopment: false,
    histories: ["2023년 1월 2차 정기모임", "2025년 10월 정기모임"],
    description: "한겨울 자하연에서 시체가 발견되었다",
    places: ["pond", "dorm", "house"],
    suspects: jahayeonSuspects,
    victims: [jahayeonVictim],
    color: "#0891b2",
  },
  {
    title: "두레문예관 살인사건",
    englishTitle: "Murder at the Dure Arts Center",
    creators: ["강재호", "고재준", "김지훈", "김현준", "안민규"],
    gameType: "TEXT",
    emoji: "🎭",
    backgroundImage: "/image/scenario/dure/dure-main.webp",
    id: "dure",
    isInDevelopment: false,
    histories: ["2023년 5월 추러스 문화행사", "2025년 12월 정기모임"],
    description: "추리연극 당일 두레문예관에서 발생한 살인사건",
    places: ["3F", "4F"],
    suspects: dureSuspects,
    victims: [dureVictim],
    color: "#ffcc00",
  },
  {
    title: "추러스 박물관 살인사건",
    englishTitle: "Murder at the Churrus Museum",
    creators: ["김지훈", "안민규"],
    gameType: "CLUE",
    backgroundImage: "/image/scenario/museum/museum-main.webp",
    id: "museum",
    isInDevelopment: false,
    histories: ["2023년 9월 OT"],
    description: "추러스 박물관에서 발생한 기괴한 살인사건",
    places: ["A", "B"],
    suspects: museumSuspects,
    victims: [museumVictim],
    color: "#d97706",
  },
  {
    id: "serial",
    title: "28동-301동 연쇄 살인사건",
    englishTitle: "Murder in the Buildings 28 and 301",
    creators: ["안민규"],
    gameType: "CLUE",
    backgroundImage: "/image/scenario/serial/serial-main.webp",
    isInDevelopment: false,
    description: "서울대학교 28동과 301동에서 동시에 사람이 추락사했다.",
    places: ["28", "301"],
    suspects: serialSuspects,
    victims: serialVictims,
    color: "#9333ea",
    histories: ["2026년 5월 정기모임"],
  },
  {
    id: "mountain",
    title: "청룡산 살인사건",
    englishTitle: "Murder on the Cheongnyong Mountain",
    creators: ["조경아", "김태연", "안민규"],
    gameType: "CLUE",
    backgroundImage: "/image/scenario/mountain/mountain-main.webp",
    isInDevelopment: false,
    description: "청룡산 등산로에서 발생한 의문의 추락사건",
    places: ["intersection", "cafe", "entrance"],
    histories: ["2026년 6월 정기모임"],
    suspects: mountainSuspects,
    victims: [mountainVictim],
    color: "#34c759",
  },
  {
    title: "추리소설가 살인사건",
    englishTitle: "Murder of the Mystery Novelist",
    creators: ["김지훈", "안민규"],
    gameType: "CLUE",
    histories: [],
    backgroundImage: "/image/scenario/novelist/novelist-main.webp",
    id: "novelist",
    isInDevelopment: false,
    places: ["room", "lounge"],
    description: "추리소설계의 거장과 함께한 신년회에서 발생한 의문의 살인사건",
    suspects: novelistSuspects,
    victims: [novelistVictim],
    color: "#ac7f5e",
  },

  {
    id: "subway",
    title: "서울대입구역 살인사건",
    englishTitle: "Murder at the SNU Subway Station",
    creators: ["안민규"],
    gameType: "CLUE",
    histories: ["2026년 11월 정기모임"],
    backgroundImage: "/image/scenario/subway/subway-main.webp",
    isInDevelopment: false,
    description: "2020년 4월, 서울대입구역에서 일어난 사망 사건",
    places: ["1F", "B1", "B2"],
    suspects: subwaySuspects,
    victims: [subwayVictim],
    color: "#00A84D",
  },
  {
    id: "clubroom",
    title: "동아리방 살인사건",
    englishTitle: "Murder in the Clubroom",
    creators: ["허정", "강재호", "오수진", "안민규"],
    gameType: "CLUE",
    histories: [],
    backgroundImage: "/image/scenario/clubroom/clubroom-main.webp",
    isInDevelopment: false,
    description: "동아리방에서 자고 있는 줄 알았던 회장이 살해된 사건",
    places: ["room", "recycling", "homes"],
    suspects: clubroomSuspects,
    victims: [clubroomVictim],
    color: "#f59e0b",
  },
  {
    id: "bluemoon",
    title: "푸른 달 살인사건",
    englishTitle: "Murder in the Blue Moon Village",
    creators: ["김시영", "김태연", "조준호"],
    gameType: "TEXT",
    emoji: "🌕",
    histories: ["2026년 겨울 대이동"],
    backgroundImage: "/image/scenario/bluemoon/bluemoon-main.webp",
    isInDevelopment: false,
    description: "푸른 달이 뜨는 밤, 한 조선시대 마을에서 벌어진 살인사건",
    places: ["village"],
    suspects: bluemoonSuspects,
    victims: [bluemoonVictim],
    color: "#1e6df4",
  },
  {
    title: "케이팝 데몬 헌터스 살인사건",
    englishTitle: "Murder of the K-pop Demon Hunters",
    creators: ["김수인", "김태연", "정해찬", "조경아"],
    gameType: "CLUE",
    backgroundImage: "/image/scenario/kpop/kpop-main.webp",
    id: "kpop",
    histories: ["2025년 여름 대이동"],
    isInDevelopment: false,
    description: "케이팝 아이돌 그룹 내에서 발생한 살인사건",
    places: ["lounge", "outdoor"],
    suspects: kpopSuspects,
    victims: [kpopVictim],
    color: "#e91e63",
  },
  {
    title: "호텔 살인사건",
    englishTitle: "Murder at the Snowbound Hotel",
    creators: ["안민규"],
    gameType: "TEXT",
    emoji: "🏨",
    backgroundImage: "/image/scenario/hotel/hotel-main.webp",
    id: "hotel",
    histories: [],
    isInDevelopment: false,
    description: "한 겨울, 눈 내린 호텔에서 발생한 실종 사건",
    places: [],
    suspects: hotelSuspects,
    victims: [hotelVictim],
    color: "#8e8e93",
  },
  {
    title: "귀신의 집 살인사건",
    englishTitle: "Murder in the Haunted House",
    creators: ["정해찬", "손주영", "안민규"],
    gameType: "CLUE",
    backgroundImage: "/image/scenario/ghost/ghost-main.webp",
    id: "ghost",
    histories: [],
    isInDevelopment: false,
    description: "귀신의 집에서 발생한 살인사건",
    places: ["haunted-house", "staff", "theme-park"],
    suspects: ghostSuspect,
    victims: [ghostVictim],
    color: "#6b7280",
  },
  {
    id: "box",
    title: "뒤주 살인사건",
    englishTitle: "Murder in the Rice Chest",
    creators: ["강재호", "고민우", "김태연", "김혜린", "오수진", "안민규"],
    gameType: "CLUE",
    histories: [],
    backgroundImage: "/image/scenario/box/box-main.webp",
    isInDevelopment: false,
    description: "1762년 7월 13일, 뒤주 안에서 시체가 발견되었다.",
    places: ["palace", "market", "abandoned-palace"],
    suspects: boxSuspects,
    victims: [boxVictim],
    color: "#a16a02",
  },
  {
    id: "parade",
    title: "퍼레이드 살인사건",
    englishTitle: "Murder at the Dark Fantasy Parade",
    creators: ["안민규"],
    gameType: "CLUE",
    histories: [],
    backgroundImage: "/image/scenario/parade/parade-main.webp",
    isInDevelopment: false,
    description: "또 다른 추추어드벤처에서 펼쳐지는 신비하고 기묘한 살인사건",
    places: ["theme-park", "staff", "storage"],
    suspects: paradeSuspects,
    victims: paradeVictims,
    color: "#BF5AF2",
  },
  {
    id: "psychic",
    title: "초능력자 살인사건",
    englishTitle: "Murder of the Psychic",
    creators: ["강재호", "고민우", "오수진", "이우재", "이지연", "안민규"],
    gameType: "INTERROGATION",
    emoji: "🔮",
    histories: [],
    backgroundImage: "/image/scenario/psychic/psychic-main.webp",
    isInDevelopment: false,
    description:
      "초능력 알약을 먹은 아침부터 연구소를 조사하고, 자정의 사건을 추리하라.",
    places: [],
    suspects: psychicSuspects,
    victims: [psychicVictim],
    color: "#422006",
  },
  {
    id: "circus",
    title: "인간 서커스 살인사건",
    englishTitle: "Murder at the Human Circus",
    creators: [
      "김혜린",
      "권현수",
      "김혁수",
      "박해율",
      "장현준",
      "정해찬",
      "임채민",
    ],
    gameType: "CLUE",
    histories: [],
    backgroundImage: "/image/scenario/circus/circus-main.webp",
    isInDevelopment: false,
    description:
      "인간 처형식 무대에서 불타 숨진 서커스 단장. 누가 그를 죽였을까?",
    places: ["auditorium", "indoor", "outdoor"],
    suspects: circusSuspects,
    victims: [circusVictim],
    color: "#991b1b",
  },
  {
    id: "cruise",
    title: "크루즈 살인사건",
    description: "",
    histories: [],
    englishTitle: "Murder on the Cruise Ship",
    creators: ["안민규"],
    gameType: null,
    isInDevelopment: true,
    backgroundImage: "/image/scenario/cruise/cruise-main.png",
    places: ["수영장 및 선베드", "카지노", "식당", "무대"],
    suspects: cruiseSuspects,
    victims: cruiseVictims,
    color: "#164E63",
  },
]);

export const scenarioCatalog = allScenarios.filter((item) => item.gameType !== null);

export type ScenarioId = (typeof scenarioCatalog)[number]["id"];

const getScenarioSummary = (
  id: ScenarioId
): ScenarioSummary & { episodeNumber: number } => {
  const scenarioIndex = scenarioCatalog.findIndex(
    (candidate) => candidate.id === id
  );
  const scenario = scenarioCatalog[scenarioIndex];

  if (!scenario) {
    throw new Error(`Scenario not found: ${id}`);
  }

  return { ...scenario, episodeNumber: scenarioIndex + 1 };
};

export const createClueScenario = (
  id: ScenarioId,
  content: Pick<
    ClueScenarioType,
    "clues" | "prologue" | "movePlaceButtons" | "additionalQuestions"
  > &
    Pick<ClueScenarioType, "interrogations">
): ClueScenarioType => {
  const scenario = getScenarioSummary(id);

  if (scenario.gameType !== "CLUE") {
    throw new Error(`Scenario is not a clue game: ${id}`);
  }

  const clueIds = new Set(content.clues.map((clue) => clue.id));
  if (clueIds.size !== content.clues.length) {
    throw new Error(`Scenario has duplicate clue IDs: ${id}`);
  }

  const places = new Set(scenario.places);
  for (const clue of content.clues) {
    if (typeof clue.place === "string" && !places.has(clue.place)) {
      throw new Error(`Unknown clue place in ${id}: ${clue.place}`);
    }
    if (typeof clue.place === "number" && !clueIds.has(clue.place)) {
      throw new Error(`Unknown parent clue in ${id}: ${clue.place}`);
    }
    if (clue.lock?.method === "clue" && !clueIds.has(clue.lock.clueId)) {
      throw new Error(
        `Unknown lock prerequisite in ${id}: ${clue.lock.clueId}`
      );
    }
  }

  for (const move of content.movePlaceButtons) {
    if (!places.has(move.from) || !places.has(move.to)) {
      throw new Error(
        `Unknown move place in ${id}: ${move.from} -> ${move.to}`
      );
    }
  }

  if (content.interrogations?.length) {
    const referenceIds = new Set(
      content.clues.map((clue) => clue.referenceId).filter(Boolean)
    );
    const questionIds = new Set<string>();
    const suspectNames = new Set(
      scenario.suspects.map((suspect) => suspect.name)
    );
    for (const question of content.interrogations) {
      if (
        questionIds.has(question.id) ||
        !suspectNames.has(question.suspectName)
      ) {
        throw new Error(`Invalid interrogation in ${id}: ${question.id}`);
      }
      questionIds.add(question.id);
      if (referenceIds.has(question.result.referenceId)) {
        throw new Error(
          `Duplicate interrogation result in ${id}: ${question.result.referenceId}`
        );
      }
      referenceIds.add(question.result.referenceId);
    }
    for (const question of content.interrogations) {
      const required = question.requiredReferenceIds;
      if (
        required.length < 1 ||
        required.length > 3 ||
        new Set(required).size !== required.length ||
        required.some((referenceId) => !referenceIds.has(referenceId))
      ) {
        throw new Error(`Invalid interrogation clues in ${id}: ${question.id}`);
      }
    }
  }

  return { ...scenario, gameType: "CLUE", ...content };
};

export const createTextScenario = (
  id: ScenarioId,
  content: Pick<TextScenarioType, "clues" | "keywordIds" | "prologue">
): TextScenarioType => {
  const scenario = getScenarioSummary(id);

  if (scenario.gameType !== "TEXT") {
    throw new Error(`Scenario is not a text game: ${id}`);
  }

  if (content.prologue.length === 0) {
    throw new Error(`Scenario has no prologue: ${id}`);
  }

  const clueIds = new Set(content.clues.map((clue) => clue.id));
  if (clueIds.size !== content.clues.length) {
    throw new Error(`Scenario has duplicate clue IDs: ${id}`);
  }

  for (const [keyword, ids] of Object.entries(content.keywordIds)) {
    for (const clueId of ids) {
      if (!clueIds.has(clueId)) {
        throw new Error(`Unknown clue ID for ${id}/${keyword}: ${clueId}`);
      }
    }
  }

  return { ...scenario, gameType: "TEXT", ...content };
};

export const createInterrogationScenario = (
  id: ScenarioId,
  content: Pick<
    InterrogationScenarioType,
    "prologue" | "phases" | "fallbackAnswers" | "people"
  >
): InterrogationScenarioType => {
  const scenario = getScenarioSummary(id);

  if (scenario.gameType !== "INTERROGATION") {
    throw new Error(`Scenario is not an interrogation game: ${id}`);
  }

  validateInterrogationPhases(
    id,
    content.phases,
    [...scenario.suspects, ...scenario.victims, ...(content.people ?? [])].map(
      (person) => person.name
    )
  );

  return { ...scenario, gameType: "INTERROGATION", ...content };
};
