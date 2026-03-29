export function Divider() {
  return <div className="art-nouveau-border my-12" />;
}

export function FloatingDiamond({ className }: { className?: string }) {
  return <div className={`floating-diamond ${className ?? ""}`} />;
}
