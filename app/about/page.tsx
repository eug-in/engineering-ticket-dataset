export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-[.16em] text-violet-600">
        About this project
      </p>
      <h1 className="mt-3 text-4xl font-black">Useful data for engineering research</h1>
      <div className="glass mt-9 rounded-3xl p-8">
        <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
          The Engineering Ticket Dataset is a synthetic software engineering dataset created to support experimentation with AI and analytics workflows.
        </p>
        <div className="mt-8 border-t border-slate-200 pt-7 dark:border-white/10">
          <p className="text-xs font-bold uppercase text-slate-500">Created by</p>
          <p className="mt-2 text-xl font-extrabold">Eugene Muinde</p>
          <p className="mt-5 font-semibold">
            Designed for AI training, ticket classification, severity prediction, root-cause analysis, and engineering analytics.
          </p>
        </div>
      </div>
    </section>
  );
}
