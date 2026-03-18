"use client";
import { notifications } from "@/lib/data";
import { Bell } from "lucide-react";

export default function NotificationsPage() {
  return (
    <div className="px-5 py-4">
      <h1 className="text-lg font-bold text-[#1E3A5F] mb-4">お知らせ</h1>

      <div className="space-y-2">
        {notifications.map((notif, i) => (
          <div
            key={i}
            className={`bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex gap-3 ${
              i === 0 ? "border-l-4 border-l-red-400" : ""
            }`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              i === 0 ? "bg-red-100 text-red-500" : "bg-gray-100 text-gray-400"
            }`}>
              <Bell size={14} />
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-0.5">{notif.date}</p>
              <p className="text-sm text-gray-700 leading-relaxed">{notif.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
