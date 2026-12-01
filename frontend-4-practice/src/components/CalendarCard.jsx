import React from 'react';
import { MONTHS_NOMINATIVE, buildCalendarGrid, isDateSelectable } from '../data/date';

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export default function CalendarCard({
    currentYear,
    currentMonth,
    selectedDay,
    today,
    onPrevMonth,
    onNextMonth,
    onSelectDay,
}) {
    const weeks = buildCalendarGrid(currentYear, currentMonth);

    return (
        <section className="calendar-card" aria-label="Календарь">
            <div className="calendar-top">
                <h2 className="card-title">
                    {MONTHS_NOMINATIVE[currentMonth]} {currentYear}
                </h2>
                <div className="calendar-controls">
                    <button
                        type="button"
                        className="icon-btn"
                        aria-label="Предыдущий месяц"
                        onClick={onPrevMonth}
                    >
                        &lt;
                    </button>
                    <button
                        type="button"
                        className="icon-btn"
                        aria-label="Следующий месяц"
                        onClick={onNextMonth}
                    >
                        &gt;
                    </button>
                </div>
            </div>

            <div className="weekdays-grid">
                {WEEKDAYS.map((weekday) => (
                    <span key={weekday} className="weekday">
                        {weekday}
                    </span>
                ))}
            </div>

            <div className="days-grid">
                {weeks.map((week, weekIndex) =>
                    week.map((cell, dayIndex) => {
                        const normalizedDate = new Date(cell.year, cell.month, cell.day);
                        const displayDay = normalizedDate.getDate();
                        const selectable =
                            cell.inCurrentMonth &&
                            today &&
                            isDateSelectable(displayDay, cell.month, cell.year, today);
                        const isSelected =
                            cell.inCurrentMonth && selectedDay === displayDay && selectable;

                        const classNames = ['day-btn'];
                        if (!selectable) classNames.push('day-btn--muted');
                        if (isSelected) classNames.push('day-btn--selected');

                        return (
                            <button
                                key={`${weekIndex}-${dayIndex}`}
                                type="button"
                                className={classNames.join(' ')}
                                disabled={!selectable}
                                aria-pressed={isSelected ? 'true' : undefined}
                                onClick={() => selectable && onSelectDay(displayDay)}
                            >
                                {displayDay}
                            </button>
                        );
                    })
                )}
            </div>
        </section>
    );
}