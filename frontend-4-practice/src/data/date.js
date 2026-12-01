export const MONTHS_NOMINATIVE = [
    'Январь',
    'Февраль',
    'Март',
    'Апрель',
    'Май',
    'Июнь',
    'Июль',
    'Август',
    'Сентябрь',
    'Октябрь',
    'Ноябрь',
    'Декабрь',
];

export const MONTHS_GENITIVE = [
    'января',
    'февраля',
    'марта',
    'апреля',
    'мая',
    'июня',
    'июля',
    'августа',
    'сентября',
    'октября',
    'ноября',
    'декабря',
];

export const DAYS_OF_WEEK = [
    'Воскресенье',
    'Понедельник',
    'Вторник',
    'Среда',
    'Четверг',
    'Пятница',
    'Суббота',
];

export function compareDates(date1, date2) {
    const d1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate()).getTime();
    const d2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate()).getTime();
    if (d1 < d2) return -1;
    if (d1 > d2) return 1;
    return 0;
}

export function isDateSelectable(day, month, year, today) {
    const candidate = new Date(year, month, day);
    return compareDates(candidate, today) >= 0;
}

export function buildCalendarGrid(year, month) {
    const firstDayOfMonth = new Date(year, month, 1);
    const startWeekday = (firstDayOfMonth.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const weeks = [];
    let currentWeek = [];

    for (let i = startWeekday - 1; i >= 0; i--) {
        currentWeek.push({
            day: daysInPrevMonth - i,
            month: month - 1,
            year,
            inCurrentMonth: false,
        });
    }

    for (let day = 1; day <= daysInMonth; day++) {
        currentWeek.push({
            day,
            month,
            year,
            inCurrentMonth: true,
        });

        if (currentWeek.length === 7) {
            weeks.push(currentWeek);
            currentWeek = [];
        }
    }

    let nextMonthDay = 1;
    while (currentWeek.length > 0 && currentWeek.length < 7) {
        currentWeek.push({
            day: nextMonthDay++,
            month: month + 1,
            year,
            inCurrentMonth: false,
        });
    }
    if (currentWeek.length > 0) {
        weeks.push(currentWeek);
    }

    return weeks;
}