export default function SkillBadge({ name, level }) {
  return (
    <div className="flex items-center justify-between px-4 py-3 rounded-xl border-2 border-[#F5D659] bg-[#EDEEAD]/60 dark:bg-transparent shadow-sm">
      <span className="font-medium">{name}</span>
      <span className="text-xs px-2.5 py-1 rounded-md bg-[#F5D659] text-[#483A23] font-semibold">
        {level}
      </span>
    </div>
  );
}