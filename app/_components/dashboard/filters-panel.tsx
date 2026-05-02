import { inputClass } from "./constants";
import { FormField } from "./shared";
import type { DateFilter, FilterType, Filters, UpdateFilter } from "./types";

export function FiltersPanel({
  filters,
  onUpdateFilter,
}: {
  filters: Filters;
  onUpdateFilter: UpdateFilter;
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">الفلاتر</h2>
        <p className="text-sm text-slate-500">
          اعرض العمليات حسب النوع أو الفترة.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <FormField label="نوع العملية" htmlFor="type-filter">
          <select
            id="type-filter"
            value={filters.type}
            onChange={(event) =>
              onUpdateFilter("type", event.target.value as FilterType)
            }
            className={inputClass}
          >
            <option value="all">كل العمليات</option>
            <option value="income">المدخلات فقط</option>
            <option value="expense">المصروفات فقط</option>
          </select>
        </FormField>

        <FormField label="الفترة" htmlFor="date-filter">
          <select
            id="date-filter"
            value={filters.date}
            onChange={(event) =>
              onUpdateFilter("date", event.target.value as DateFilter)
            }
            className={inputClass}
          >
            <option value="all">كل التواريخ</option>
            <option value="today">اليوم</option>
            <option value="week">الأسبوع</option>
            <option value="month">الشهر</option>
            <option value="custom">فترة مخصصة</option>
          </select>
        </FormField>

        {filters.date === "custom" && (
          <>
            <FormField label="من" htmlFor="from-filter">
              <input
                id="from-filter"
                type="date"
                value={filters.from}
                onChange={(event) =>
                  onUpdateFilter("from", event.target.value)
                }
                className={inputClass}
              />
            </FormField>

            <FormField label="إلى" htmlFor="to-filter">
              <input
                id="to-filter"
                type="date"
                value={filters.to}
                onChange={(event) => onUpdateFilter("to", event.target.value)}
                className={inputClass}
              />
            </FormField>
          </>
        )}
      </div>
    </section>
  );
}
