export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 text-slate-600 dark:text-slate-300">{subtitle}</p>
      )}
    </div>
  );
}