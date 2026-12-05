import React from 'react';
import ShieldText from '../../components/ShieldText';

export default function Axis1Page() {
  return (
    <div className="container max-w-4xl mx-auto space-y-12 py-0">
      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
          Axis I — Systems &amp; Decision Design
        </h1>
        <ShieldText className="text-base text-slate-200 font-medium leading-relaxed max-w-2xl">
          Helping organizations make better decisions with data they can trust
        </ShieldText>
        <ShieldText className="text-base text-slate-300 leading-relaxed max-w-prose">
          Most organizations don’t struggle because they lack data or tools. They struggle because decisions are unclear, information arrives too late, or systems optimize the wrong behavior.
        </ShieldText>
        <ShieldText className="text-base text-slate-300 leading-relaxed max-w-prose">
          Axis I focuses on designing decision systems — the combination of data, models, metrics, and organizational processes that determine how choices are made in practice.
        </ShieldText>
      </header>

      <section className="card bg-slate-900/25 border-slate-800/80 p-6 md:p-8 space-y-4">
        <h2 className="text-lg font-bold text-slate-100">What This Covers</h2>
        <ShieldText className="text-sm text-slate-300">Axis I work typically includes:</ShieldText>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300">
          <li><ShieldText as="span">data and AI/ML system design,</ShieldText></li>
          <li><ShieldText as="span">decision diagnostics and redesign,</ShieldText></li>
          <li><ShieldText as="span">metrics, incentives, and feedback loops,</ShieldText></li>
          <li><ShieldText as="span">research and frameworks for complex environments.</ShieldText></li>
        </ul>
        <ShieldText className="text-sm text-slate-400">
          The emphasis is not on tools alone, but on how decisions move through the organization.
        </ShieldText>
      </section>

      <section className="card bg-slate-900/25 border-slate-800/80 p-6 md:p-8 space-y-4">
        <h2 className="text-lg font-bold text-slate-100">How We Work</h2>
        <ShieldText className="text-sm text-indigo-400 font-semibold">Start with diagnosis, not solutions.</ShieldText>
        <ShieldText className="text-sm text-slate-300">Every engagement begins by identifying:</ShieldText>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300">
          <li><ShieldText as="span">which decisions matter most,</ShieldText></li>
          <li><ShieldText as="span">how they are currently made,</ShieldText></li>
          <li><ShieldText as="span">where information, authority, or incentives break down,</ShieldText></li>
          <li><ShieldText as="span">and what prevents learning from outcomes.</ShieldText></li>
        </ul>
        <ShieldText className="text-sm text-slate-400">Only then do we design or implement systems.</ShieldText>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-bold text-slate-100">Core Engagements</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-slate-900/30 border-slate-800/80 p-6 space-y-3 text-sm text-slate-300">
            <h3 className="text-base font-bold text-slate-100">Data, AI &amp; ML Systems</h3>
            <ShieldText>Build systems teams can understand, maintain, and act on.</ShieldText>
            <ShieldText className="text-slate-400">End-to-end data pipelines tied to decision workflows</ShieldText>
            <ShieldText className="text-slate-400">ML models with clear assumptions, limits, and monitoring</ShieldText>
            <ShieldText className="text-slate-400">Integration into real processes, not unused dashboards</ShieldText>
            <ShieldText className="text-slate-200 pt-2"><strong>Outcome:</strong> faster decision cycles, fewer black boxes, higher adoption.</ShieldText>
          </div>
          <div className="card bg-slate-900/30 border-slate-800/80 p-6 space-y-3 text-sm text-slate-300">
            <h3 className="text-base font-bold text-slate-100">Decision Systems &amp; Organizational Design</h3>
            <ShieldText>Make decision-making explicit and improvable.</ShieldText>
            <ShieldText className="text-slate-400">Map how key decisions are actually made</ShieldText>
            <ShieldText className="text-slate-400">Identify bottlenecks in information, ownership, or incentives</ShieldText>
            <ShieldText className="text-slate-400">Redesign decision rights, metrics, and feedback loops</ShieldText>
            <ShieldText className="text-slate-200 pt-2"><strong>Outcome:</strong> clearer ownership, fewer stalled discussions, metrics that reflect real priorities.</ShieldText>
          </div>
          <div className="card bg-slate-900/30 border-slate-800/80 p-6 space-y-3 text-sm text-slate-300">
            <h3 className="text-base font-bold text-slate-100">Research &amp; Thought Leadership</h3>
            <ShieldText>Support long-term thinking under uncertainty.</ShieldText>
            <ul className="list-disc pl-5 space-y-1 text-slate-400">
              <li><ShieldText as="span">decision quality in complex systems,</ShieldText></li>
              <li><ShieldText as="span">collaborative and inclusive decision-making,</ShieldText></li>
              <li><ShieldText as="span">consensus building and negotiated trade-offs,</ShieldText></li>
              <li><ShieldText as="span">learning systems inside institutions.</ShieldText></li>
            </ul>
            <ShieldText className="text-slate-200 pt-2"><strong>Outcome:</strong> frameworks that inform strategy, policy, and leadership development.</ShieldText>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card bg-slate-900/25 border-slate-800/80 p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-100">Engagement Models</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300">
            <li><strong className="text-slate-100">Diagnostic (2–8 weeks):</strong> <ShieldText as="span">Clarify decision bottlenecks and recommend focused interventions.</ShieldText></li>
            <li><strong className="text-slate-100">Delivery &amp; Architecture (3–12 months):</strong> <ShieldText as="span">Design and implement systems teams can own and evolve.</ShieldText></li>
            <li><strong className="text-slate-100">Embedded Advisory:</strong> <ShieldText as="span">Ongoing support during scale, transition, or restructuring.</ShieldText></li>
          </ul>
        </div>

        <div className="card bg-slate-900/25 border-slate-800/80 p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-100">Who This Is For</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300">
            <li><ShieldText as="span">Startups and scale-ups designing core systems</ShieldText></li>
            <li><ShieldText as="span">NGOs and public-interest organizations balancing impact and accountability</ShieldText></li>
            <li><ShieldText as="span">Policy-adjacent and research teams working with uncertainty</ShieldText></li>
          </ul>
        </div>
      </section>

      <section className="card bg-slate-900/40 border-indigo-900/40 p-6 md:p-8 space-y-3">
        <h2 className="text-lg font-bold text-slate-100">How to Start</h2>
        <ShieldText className="text-sm text-slate-300">We begin with one question:</ShieldText>
        <ShieldText className="text-base text-indigo-300 italic font-medium">
          Which decision, if improved, would make the biggest difference right now?
        </ShieldText>
      </section>
    </div>
  );
}
