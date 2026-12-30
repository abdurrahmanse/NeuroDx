/** Re-mounts on each navigation, giving every page a short entrance. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-in duration-500 fade-in slide-in-from-bottom-2 motion-reduce:animate-none">
      {children}
    </div>
  );
}
