import { scenarioCatalog } from "@/fixtures";
import { CertificationCardType } from "@/types";

const CERTIFICATION_STORAGE_KEY = "cert-cards";

function buildCertificationCard(
  scenarioId: string,
  isSuccess: boolean
): CertificationCardType | null {
  const scenario = scenarioCatalog.find((item) => item.id === scenarioId);

  if (!scenario) {
    return null;
  }

  return {
    scenarioId,
    title: scenario.title,
    description: scenario.description ?? "",
    image: scenario.backgroundImage,
    posterImage: `/image/certiciation-card/${scenarioId}.webp`,
    date: scenario.histories?.[scenario.histories.length - 1] ?? "",
    isSuccess,
    color: scenario.color,
    historyLabel: scenario.histories?.[scenario.histories.length - 1],
  };
}

function getStoredScenarioIds(): string[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const rawValue = localStorage.getItem(CERTIFICATION_STORAGE_KEY);
    const parsedValue = JSON.parse(rawValue ?? "[]");

    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return Array.from(
      new Set(
        parsedValue
          .filter(
            (value): value is string =>
              typeof value === "string" && value.length > 0
          )
          .map((scenarioId) =>
            scenarioId === "jjajang" ? "psychic" : scenarioId
          )
      )
    );
  } catch {
    return [];
  }
}

export function getAllCertificationCards(): CertificationCardType[] {
  const storedScenarioIds = new Set(getStoredScenarioIds());

  return scenarioCatalog
    .map((scenario) =>
      buildCertificationCard(scenario.id, storedScenarioIds.has(scenario.id))
    )
    .filter((card): card is CertificationCardType => card != null);
}

export function getCertificationCards(): CertificationCardType[] {
  return getStoredScenarioIds()
    .map((scenarioId) => buildCertificationCard(scenarioId, true))
    .filter((card): card is CertificationCardType => card != null);
}

export function saveScenarioCertification(
  scenarioId: string,
  accusedSuspect: string
): CertificationCardType | null {
  if (typeof window === "undefined") {
    return null;
  }

  const certificationCard = buildCertificationCard(scenarioId, Boolean(accusedSuspect));

  if (!certificationCard) {
    return null;
  }

  const previousScenarioIds = getStoredScenarioIds();
  const nextScenarioIds = [
    scenarioId,
    ...previousScenarioIds.filter((storedScenarioId) => storedScenarioId !== scenarioId),
  ];

  localStorage.setItem(
    CERTIFICATION_STORAGE_KEY,
    JSON.stringify(nextScenarioIds)
  );

  return certificationCard;
}
