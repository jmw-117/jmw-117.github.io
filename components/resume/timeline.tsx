type Milestone = { date: string; label: string; description: string };

export function Timeline({ milestones }: { milestones: Milestone[] }) {
  return <ol className="delivery-timeline" role="list">{milestones.map(item =>
    <li key={item.date}><time dateTime={item.date}>{item.label}</time><p>{item.description}</p></li>
  )}</ol>;
}
