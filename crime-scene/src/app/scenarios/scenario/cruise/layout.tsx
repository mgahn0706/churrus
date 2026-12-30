import { createScenarioMetadata } from "@/libs/scenarioMetadata";

export const metadata = {
  ...createScenarioMetadata("cruise"),
  robots: { index: false },
};

export default function CruiseLayout({
  children,
}: LayoutProps<"/scenarios/scenario/cruise">) {
  return children;
}
