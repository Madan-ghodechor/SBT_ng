export class DateUtils {
  static formatDate(date: Date | string, separator = '-'): string {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}${separator}${month}${separator}${day}`;
  }

  static addDays(date: Date | string, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  static getDifferenceInDays(startDate: Date | string, endDate: Date | string): number {
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    const diff = end - start;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  static isPastDate(date: Date | string): boolean {
    const target = new Date(date);
    target.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return target < today;
  }
}

