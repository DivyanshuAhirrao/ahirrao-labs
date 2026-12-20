export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <img src="/favicon.svg" alt="" width={28} height={28} className="size-7" />
      <span className="text-sm font-semibold tracking-[0.2em]">
        AHIRRAO <span className="text-muted-foreground">LABS</span>
      </span>
    </span>
  );
}
