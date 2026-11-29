import type { RequirementSummary } from "@/lib/ai/schemas/requirementSummary";

const SECTIONS: { key: keyof RequirementSummary; title: string }[] = [
  { key: "features", title: "Features" },
  { key: "business_rules", title: "Business rules" },
  { key: "missing_requirements", title: "Missing requirements" },
  { key: "ambiguities", title: "Ambiguities" },
  { key: "edge_cases", title: "Edge cases" },
];

type SummaryViewProps = {
  summary: RequirementSummary;
};

export default function SummaryView({ summary }: SummaryViewProps) {
  return (
    <div className="space-y-5">
      {SECTIONS.map(({ key, title }) => (
        <section key={key}>
          <h3 className="text-sm font-semibold text-purple-700">{title}</h3>
          {summary[key].length === 0 ? (
            <p className="mt-1 text-sm text-gray-400">None found.</p>
          ) : (
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-gray-700">
              {summary[key].map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}