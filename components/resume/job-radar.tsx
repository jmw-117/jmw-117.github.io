import { Timeline } from './timeline';

const studies = [
  {
    kind: 'Reference architecture', title: 'From discovery to a verified record',
    outcome: 'All 17 vacancies in the prepared report matched a unique tracker record.',
    question: 'Where does a vacancy become safe to report?',
    steps: ['Discover', 'Reserve', 'Read back'],
    detail: 'The scheduled workflow retrieves public listings and resolves their identity against the Tracker. A verified reservation makes a vacancy eligible for the report. The Scorecard measures source coverage and outcomes separately.',
    note: 'The two workbooks have different responsibilities. A successful write to one cannot certify a write to the other.',
  },
  {
    kind: 'Decision record · ADR-003', title: 'One vacancy, one reporting day',
    outcome: 'The same run filtered out 10 duplicate listings before preparing the report.',
    question: 'How do you suppress repeats and still recognise a vacancy tomorrow?',
    steps: ['Resolve identity', 'Check EAT date', 'Admit or hold'],
    detail: 'The same role can arrive through several sources or recur in a later run. Job Radar compares its canonical identity with reservations for the same East Africa Time calendar date. An uncertain match is held for review.',
    note: 'Run-only checks can repeat a vacancy. All-history suppression can hide a valid rediscovery. A daily boundary preserves the history and allows a fresh check tomorrow.',
  },
  {
    kind: 'Operating model', title: 'Separate an archive from a publication',
    outcome: 'The archive held all 17 records. Delivery stayed unconfirmed while the workflow waited for a receipt.',
    question: 'What can an operator prove after a partial run?',
    steps: ['Verify archive', 'Check delivery', 'Record outcome'],
    detail: 'A saved report establishes an archive. Publication requires separate positive evidence. The operating records retain coverage gaps, reservations and delivery state so an operator can reconcile an interrupted run.',
    note: 'A report can exist even when delivery is uncertain. Keep the receipt and the delivery evidence separate so the operator can explain both.',
  },
];

function StudyDiagram({ index }: { index: number }) {
  return <svg className="study-diagram" viewBox="0 0 250 58" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path className="diagram-track" d={index===1?'M44 29h42l16-13h40l13 13h54M86 29l16 13h40l13-13':'M43 29h161'} />
    {index===0 ? <><path d="m16 23 14-7 14 7-14 7zm0 8 14 7 14-7"/><rect x="108" y="16" width="32" height="26" rx="4"/><path d="M115 25h18m-18 8h10"/></> : index===1 ? <><circle cx="30" cy="29" r="13"/><path d="M24 28h12m-12 5h7"/><path d="m124 17 12 12-12 12-12-12z"/></> : <><path d="M17 20h25v20H17zm-2-5h29v6H15"/><circle cx="124" cy="29" r="13"/><path d="m118 29 4 4 8-9"/></>}
    <circle cx="220" cy="29" r="13"/><path d="m214 29 4 4 8-9"/>
  </svg>;
}

export function JobRadar() {
  return <div className="radar wrap" id="job-radar">
    <p className="eyebrow">Architecture portfolio</p><h2>Job Radar</h2>
    <p className="radar-intro">Three design decisions, illustrated by one recorded run on 3 December 2026.</p>
    <div className="study-grid">{studies.map((study,index)=><details className="study" key={study.title} open={index === 0}>
      <summary><span className="study-kind">{study.kind}</span><StudyDiagram index={index}/><span className="study-heading"><strong>{study.title}</strong><span className="study-outcome">{study.outcome}</span></span><span className="study-action">Explore the design <span className="disclosure-sign" aria-hidden="true"/></span></summary>
      <div className="study-body">
        <ol aria-label="Workflow stages">{study.steps.map(step=><li key={step}>{step}</li>)}</ol>
        <dl className="case-story">
          <div><dt>The problem</dt><dd>{study.question}</dd></div>
          <div><dt>What I built</dt><dd>{study.detail}</dd></div>
          <div><dt>Lessons learnt</dt><dd>{study.note}</dd></div>
        </dl>
      </div>
    </details>)}</div>
    <details className="radar-history project-note"><summary>Job Radar decision timeline <span className="disclosure-sign" aria-hidden="true"/></summary>
      <Timeline milestones={[
        {date:'2026-12-02',label:'2 Dec 2026',description:'Separated the architecture description, technical contracts and decision history into three maintained documents.'},
        {date:'2026-12-03',label:'3 Dec 2026',description:'Revised the report section order while preserving stored identities, schema and historical records.'}
      ]}/>
      <p>At this documentation baseline, controlled live runs had been observed. Full end-to-end acceptance was still pending.</p>
    </details>
  </div>;
}
