import { useMemo } from "react";

export const DocumentPreview = ({
  title,
  subtitle,
  lines,
}: {
  title: string;
  subtitle?: string;
  lines?: string[];
}) => {
  const bodyLines = useMemo(() => {
    if (lines && lines.length) return lines;
    return [
      "Ce document est une prévisualisation (mock) au format A4.",
      "Il sera remplacé par le PDF réel lors de l’intégration backend.",
      "",
      "Nom / Matricule : ____________________________",
      "Date : ____ / ____ / ______",
      "",
      "Signature : _________________________________",
    ];
  }, [lines]);

  return (
    <div className="w-full flex justify-center">
      <div
        className="bg-white text-black border border-black/10 shadow-lg rounded-md overflow-hidden"
        style={{
          width: "100%",
          maxWidth: 360,
          aspectRatio: "210 / 297",
        }}
      >
        <div className="p-4 border-b border-black/10">
          <div className="text-xs uppercase tracking-widest text-black/60">SICAM</div>
          <div className="text-lg font-bold">{title}</div>
          {subtitle && <div className="text-xs text-black/60 mt-0.5">{subtitle}</div>}
        </div>
        <div className="p-4 text-sm leading-relaxed whitespace-pre-wrap">
          {bodyLines.map((l, idx) => (
            <div key={idx}>{l || <span>&nbsp;</span>}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

