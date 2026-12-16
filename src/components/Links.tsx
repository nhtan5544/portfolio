import { Github, Linkedin } from "lucide-react";

export default function Links() {
  return (
    <div className="flex gap-5">
      <a className="inline-flex items-center gap-2 hover:text-primary" href="https://www.linkedin.com/in/tan-nguyen-huu-0ab0721b1/">
        <Linkedin size={17} /> LinkedIn
      </a>
      <a className="inline-flex items-center gap-2 hover:text-primary" href="https://github.com/nhtan5544">
        <Github size={17} /> GitHub
      </a>
    </div>
  );
}
