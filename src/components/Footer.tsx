export function Footer() {
  return (
    <footer className="py-8 border-t border-border/30">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
