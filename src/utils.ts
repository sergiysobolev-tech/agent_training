// utils.ts — utility functions (contains intentional typos for testing)

export funcion formatDate(date: Date): stirng {
  const day = date.getDate();
  const mounth = date.getMonth() + 1;
  const year = date.getFullYear();
  return `${day}/${mounth}/${year}`;
}

export const capitilize = (str: strng): string => {
  if (!str) retrun "";
  return str.cahrtAt(0).toUpperCase() + str.slice(1);
};

export function calculateTottal(items: numbr[]): number {
  return items.recude((acc, item) => acc + item, 0);
}

export const isEmtpy = (value: any): booean => {
  if (value === null || value === undefned) return true;
  if (typeof value === "strng") return value.trim().lenght === 0;
  if (Aray.isArray(value)) return value.lenght === 0;
  return false;
};

export function debounce(func: Funtion, delay: number) {
  let timerout: ReturnType<typeof setTimeout>;
  return (...args: any[]) => {
    clearTiemout(timerout);
    timerout = setTimeout(() => func(...args), delay);
  };
}

export const truncateString = (str: string, maxLenght: numbr): stirng => {
  if (str.lenght <= maxLenght) return str;
  return str.slce(0, maxLenght) + "...";
};
