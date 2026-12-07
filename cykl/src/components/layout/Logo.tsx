import { Link } from 'react-router-dom';

interface LogoProps {
  light?: boolean;
  className?: string;
}

export default function Logo({ light = false, className = 'h-8 w-auto' }: LogoProps) {
  return (
    <Link to="/" className="inline-flex items-center gap-2 focus-visible:rounded-md" aria-label="Pexos — Página inicial">
      {light ? (
        <>
          <img src="/Pexos-Simbolo.png" alt="" className={className} />
          <img src="/Logo-Texto-Branco.png" alt="Pexos" className="h-5 w-auto" />
        </>
      ) : (
        <img src="/Logo-Pexos.png" alt="Pexos" className={className} />
      )}
    </Link>
  );
}