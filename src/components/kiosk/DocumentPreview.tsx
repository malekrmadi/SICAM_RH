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
          maxWidth: 420,
          aspectRatio: "210 / 297",
        }}
      >
        <div className="p-5 border-b border-black/10 flex items-start justify-between gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-black/60">SICAM</div>
            <div className="text-xl font-bold leading-tight">{title}</div>
            {subtitle && <div className="text-xs text-black/60 mt-1">{subtitle}</div>}
          </div>
          <div className="shrink-0 text-right">
            <div className="text-[11px] text-black/60">Réf. DOC</div>
            <div className="text-sm font-mono">SC-{String(title).slice(0, 3).toUpperCase()}-2026</div>
          </div>
        </div>

        <div className="p-5 text-sm leading-relaxed whitespace-pre-wrap">
          {bodyLines.map((l, idx) => (
            <div key={idx} className="min-h-[18px]">{l || <span>&nbsp;</span>}</div>
          ))}

          <div className="mt-6 grid grid-cols-2 gap-4 text-xs">
            <div className="border border-black/10 rounded-md p-3">
              <div className="text-black/60 uppercase tracking-wider text-[10px] mb-2">Cachet</div>
              <div className="h-14 border border-dashed border-black/20 rounded-md" />
            </div>
            <div className="border border-black/10 rounded-md p-3">
              <div className="text-black/60 uppercase tracking-wider text-[10px] mb-2">Signature</div>
              <div className="h-14 border border-dashed border-black/20 rounded-md" />
            </div>
          </div>
        </div>

        <div className="px-5 py-3 border-t border-black/10 text-[11px] text-black/50 flex items-center justify-between">
          <span>SICAM — Service RH</span>
          <span>Document généré (mock)</span>
        </div>
      </div>
    </div>
  );
};

