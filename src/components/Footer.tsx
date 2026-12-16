import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="wrap flex items-center justify-between py-6 text-sm text-muted-foreground">
      <span>© {new Date().getFullYear()} Nguyen Huu Tan</span>
      <a className="flex items-center gap-1 py-3 hover:text-primary" href="#home">Back to top <ArrowUp size={16} /></a>
    </footer>
  );
}
