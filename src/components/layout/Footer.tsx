import { ArrowUp } from 'lucide-react';
import { personal } from '../../data/personal';
import { Container } from '../ui/Container';

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-4 font-mono text-[12px] text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {personal.name}. {personal.location}.
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-fg">
          Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
        </a>
      </Container>
    </footer>
  );
}
