export default function TechStack({ stack, className = '' }: { stack: string[]; className?: string }) {
  return (
    <ul aria-label="Built with" className={`flex flex-wrap ${className}`}>
      {stack.map((tech) => (
        <li key={tech} className="rounded-sm border border-ink/40 px-[0.6em] py-[0.15em]">
          {tech}
        </li>
      ))}
    </ul>
  )
}
