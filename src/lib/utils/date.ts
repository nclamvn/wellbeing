import { format, formatDistanceToNow, isToday, isYesterday } from "date-fns";
import { vi } from "date-fns/locale";

export function formatRelativeDate(date: Date): string {
  if (isToday(date)) return "Hôm nay";
  if (isYesterday(date)) return "Hôm qua";
  return format(date, "dd/MM/yyyy", { locale: vi });
}

export function formatTime(date: Date): string {
  return format(date, "HH:mm", { locale: vi });
}

export function formatFullDate(date: Date): string {
  return format(date, "EEEE, dd MMMM yyyy", { locale: vi });
}

export function formatDistanceVi(date: Date): string {
  return formatDistanceToNow(date, { addSuffix: true, locale: vi });
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Chào buổi sáng";
  if (hour < 18) return "Chào buổi chiều";
  return "Chào buổi tối";
}
