export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/10">
      <div className="container py-10">
        <div className="rounded-2xl border border-white/20 bg-white/10 p-6 text-sm text-white/80 shadow-lg backdrop-blur-lg">
          <p>© {new Date().getFullYear()} NexaIT Services. All rights reserved.</p>
          <p className="mt-1 text-white/60">
            Building secure, scalable digital products for modern businesses.
          </p>
        </div>
      </div>
    </footer>
  );
}
