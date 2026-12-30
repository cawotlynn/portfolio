export default function TechStack({ stack, className = '' }: { stack: string[]; className?: string }) {
  return (
    <ul aria-label="Built with" className={`flex flex-wrap gap-1.5 ${className}`}>
      {stack.map((tech) => (
        <li key={tech} className="rounded-sm border border-ink/40 px-2 py-0.5 text-[0.8125rem]">
          {tech}
        </li>
      ))}
    </ul>
  )
}
