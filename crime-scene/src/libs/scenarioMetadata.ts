import type { Metadata } from "next";
import { allScenarios } from "@/fixtures";

export const createScenarioMetadata = (id: (typeof allScenarios)[number]["id"]): Metadata => {
  const scenario = allScenarios.find((candidate) => candidate.id === id);

  if (!scenario) {
    throw new Error(`Scenario not found: ${id}`);
  }

  return {
    title: {
      absolute: `${scenario.title} | 협동 크라임씬`,
    },
  };
};
