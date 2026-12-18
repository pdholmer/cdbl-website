export interface DateRowItem {
  date: string;
  label: string;
  /** Red is for Opening Day only. */
  openingDay?: boolean;
}

/** Slate rows with the date on a darker cell. */
const DateRows = ({ items, size, className = "" }: { items: DateRowItem[]; size?: "tall"; className?: string }) => {
  if (!items.length) return null;
  return (
    <ol className={`v1-date-rows ${className}`} data-size={size} data-testid="date-rows">
      {items.map((item) => (
        <li key={`${item.date}-${item.label}`} className="v1-date-row" data-opening-day={item.openingDay ? "true" : undefined}>
          <span className="v1-date-cell">
            <span className="v1-display v1-d4">{item.date}</span>
          </span>
          <span className="v1-date-label v1-label">{item.label}</span>
        </li>
      ))}
    </ol>
  );
};

export default DateRows;
