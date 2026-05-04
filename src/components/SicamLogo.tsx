export const SicamLogo = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <div className="relative">
      <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center font-bold text-primary-foreground text-sm">
        S
      </div>
      <div className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-sm bg-foreground" />
    </div>
    <div className="leading-tight">
      <div className="font-bold tracking-tight">SICAM<span className="text-primary"> Connect</span></div>
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">SICAM</div>
    </div>
  </div>
);

