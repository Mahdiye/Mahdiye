export function CaseNavigation({ sections }: { sections: readonly { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="case-navigation">
      <p>On this page</p>
      <ul>
        {sections.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
      </ul>
    </nav>
  );
}
