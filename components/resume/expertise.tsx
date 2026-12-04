import { SiteLink } from './site-link';
const disciplines = [
  { id: 'ai', name: 'AI Platforms', short: 'Ground an answer in evidence.', stack: 'Agentic AI · RAG · MCP',
    detail: 'A useful assistant retrieves the policy that applied to the customer, checks its scope and hands unclear cases to a person with the evidence attached.',
    steps: ['Retrieve', 'Check scope', 'Review'], link:'/insights/when-an-ai-assistant-should-ask/', linkLabel:'Explore the AI decision' },
  { id: 'cloud', name: 'Cloud Architecture', short: 'Keep essential services usable.', stack: 'Azure · GCP · Kubernetes',
    detail: 'Separate the actions that need fresh data from those that can continue safely during an interruption. Give each path an owner and a way back to normal service.',
    steps: ['Request', 'Live / fallback', 'Response'], link:'/insights/designing-for-a-partial-outage/', linkLabel:'Explore the resilience decision' },
  { id: 'team', name: 'Engineering Leadership', short: 'Give the next team what it needs.', stack: 'React · TypeScript · DevSecOps',
    detail: 'Bring engineering, product and support into the release conversation. A shared rehearsal shows whether someone outside the build team can explain and recover a delayed request.',
    steps: ['Build', 'Rehearse', 'Hand over'], link:'/insights/write-the-handover-before-release/', linkLabel:'Explore the delivery decision' }
];

function Diagram({ item }: { item: typeof disciplines[number] }) {
  return <figure className="system-figure">
    <svg viewBox="0 0 360 132" aria-hidden="true" focusable="false" fill="none">
      <g className="diagram-guide"><path d="M0 28H360M0 66H360M0 104H360M68 0v132m112-132v132m112-132v132" /></g>
      {item.id === 'ai' && <g className="diagram-ink">
        <path data-stage="0" d="M33 43h46l18 10H51zm0 13 18 10h46m-64 3 18 10h46M98 61h36q12 0 17-7l13-15m-65 28h30q11 0 19 8l16 16"/>
        <path data-stage="1" className="diagram-fill" d="m180 41 24 25-24 25-24-25z"/>
        <g data-stage="2"><path d="M205 66h58m-7-6 7 6-7 6"/><circle cx="292" cy="66" r="21"/><path d="m282 66 7 7 14-15"/></g>
      </g>}
      {item.id === 'cloud' && <g className="diagram-ink">
        <g data-stage="0"><circle cx="68" cy="66" r="15"/><circle className="diagram-fill" cx="68" cy="66" r="5"/></g>
        <path d="M83 66h23c21 0 21-31 42-31h72c17 0 17 31 38 31h20"/>
        <path data-stage="1" className="diagram-dashed" d="M104 66c24 0 21 30 44 30h72c19 0 19-30 40-30"/>
        <rect className="diagram-fill" x="161" y="26" width="38" height="18" rx="3"/><rect x="161" y="87" width="38" height="18" rx="3"/>
        <path data-stage="2" d="M277 59h29v14h-29z"/>
      </g>}
      {item.id === 'team' && <g className="diagram-ink">
        <path d="M81 59h78m40 0h74m-7-6 7 6-7 6"/><rect x="54" y="45" width="28" height="28" rx="3"/>
        <path data-stage="0" d="m60 59 6 6 10-12"/><circle data-stage="1" className="diagram-fill" cx="180" cy="59" r="16"/>
        <g data-stage="2"><circle cx="292" cy="59" r="16"/><path d="m284 59 6 6 10-12"/></g>
        <path className="diagram-dashed" d="M180 76v7q0 14-14 14H84q-16 0-16-14v-4m-5 5 5-5 5 5"/>
      </g>}
      <g className="step-lights">{[68,180,292].map((x,i)=><circle key={x} data-stage={i} cx={x} cy="119" r="3" />)}</g>
    </svg>
    <figcaption>{item.steps.map((step,i) => <span data-stage={i} key={step}>{step}</span>)}</figcaption>
  </figure>;
}

export function Expertise() {
  return <section id="expertise" className="expertise navy" aria-labelledby="expertise-title">
    <div className="section wrap">
      <h2 id="expertise-title">Strategy. <span>Systems.</span> Software.</h2>
      <div className="disciplines">{disciplines.map((item,index) =>
        <details className="discipline" key={item.id} name="expertise" open={index===0}>
          <summary><svg className="discipline-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            {item.id === 'ai' ? <><circle cx="5" cy="12" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m7 11 9-5m-9 7 9 5"/></> :
             item.id === 'cloud' ? <path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/> :
             <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>}
          </svg><span>{item.name}</span>
          <span className="discipline-short">{item.short}</span><span className="disclosure-sign" aria-hidden="true" /></summary>
          <div className="discipline-panel"><div><p>{item.detail}</p><p className="tools-line">{item.stack}</p>
            <SiteLink className="editorial-link" href={item.link}>{item.linkLabel} <span aria-hidden="true">→</span></SiteLink>
          </div><Diagram item={item}/></div>
        </details>)}</div>
    </div>
  </section>;
}
