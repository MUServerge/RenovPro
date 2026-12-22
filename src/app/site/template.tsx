// Re-mounted on every navigation: gives each page a short fade-in.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="rp-page">{children}</div>;
}
