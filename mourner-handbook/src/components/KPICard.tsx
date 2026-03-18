"use client";

interface KPICardProps {
  title: string;
  value: string;
  subtext?: string;
  icon?: React.ReactNode;
}

export function KPICard({ title, value, subtext, icon }: KPICardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-500">{title}</span>
        {icon && <span className="text-accent">{icon}</span>}
      </div>
      <p className="text-2xl font-bold text-primary font-[Inter]">{value}</p>
      {subtext && <p className="text-xs text-gray-400 mt-1">{subtext}</p>}
    </div>
  );
}
