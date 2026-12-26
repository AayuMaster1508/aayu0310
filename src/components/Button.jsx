import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
export default function Button({ href, children, variant = 'primary', external = false }) {
  const Icon = external ? ArrowUpRight : ArrowDownRight;
  return <a className={`button button-${variant}`} href={href}><span>{children}</span><Icon size={17} aria-hidden="true" /></a>;
}
