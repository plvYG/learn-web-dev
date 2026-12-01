const MONTHS_NOMINATIVE = [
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

const MONTHS_GENITIVE = [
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

const DAYS_OF_WEEK_FULL = [
    'Воскресенье',
    'Понедельник',
    'Вторник',
    'Среда',
    'Четверг',
    'Пятница',
    'Суббота',
];

const DEFAULT_SLOTS = [
    { time: '10:00', booked: false },
    { time: '11:00', booked: true },
    { time: '12:00', booked: false },
    { time: '13:00', booked: true },
    { time: '14:00', booked: false },
    { time: '15:30', booked: false },
    { time: '17:00', booked: false },
    { time: '18:30', booked: false },
];

const today = new Date();
today.setHours(0, 0, 0, 0);

const state = {
    currentYear: today.getFullYear(),
    currentMonth: today.getMonth(),
    selectedDay: today.getDate(),
    selectedTime: null,
    slotsByDateKey: {},
};

function compareDates(date1, date2) {
    const d1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate()).getTime();
    const d2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate()).getTime();
    if (d1 < d2) return -1;
    if (d1 > d2) return 1;
    return 0;
}

function isDateSelectable(day, month, year, referenceDate) {
    const candidate = new Date(year, month, day);
    return compareDates(candidate, referenceDate) >= 0;
}

function buildCalendarGrid(year, month) {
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

function getDateKey(year, month, day) {
    const normalized = new Date(year, month, day);
    const y = normalized.getFullYear();
    const m = String(normalized.getMonth() + 1).padStart(2, '0');
    const d = String(normalized.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function getSlotsForSelectedDay() {
    if (state.selectedDay === null) return [];
    const key = getDateKey(state.currentYear, state.currentMonth, state.selectedDay);
    if (!state.slotsByDateKey[key]) {
        const dayOffset = state.selectedDay % 2;
        state.slotsByDateKey[key] = DEFAULT_SLOTS.map((slot, idx) => ({
            ...slot,
            booked: slot.booked || (idx === 2 && dayOffset === 1),
        }));
    }
    return state.slotsByDateKey[key];
}

function pickDefaultDayForMonth(year, month) {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let day = 1; day <= daysInMonth; day++) {
        if (isDateSelectable(day, month, year, today)) {
            return day;
        }
    }
    return null;
}

function renderCalendar() {
    const monthTitleEl = document.querySelector('.calendar-card .card-title');
    const daysGridEl = document.querySelector('.days-grid');
    if (!monthTitleEl || !daysGridEl) return;

    monthTitleEl.textContent = `${MONTHS_NOMINATIVE[state.currentMonth]} ${state.currentYear}`;

    const weeks = buildCalendarGrid(state.currentYear, state.currentMonth);
    let html = '';

    for (const week of weeks) {
        for (const cell of week) {
            const normalizedDate = new Date(cell.year, cell.month, cell.day);
            const displayDay = normalizedDate.getDate();
            const selectable =
                cell.inCurrentMonth &&
                isDateSelectable(displayDay, cell.month, cell.year, today);
            const isSelected =
                cell.inCurrentMonth && state.selectedDay === displayDay && selectable;

            const classes = ['day-btn'];
            if (!selectable) classes.push('day-btn--muted');
            if (isSelected) classes.push('day-btn--selected');

            html += `
        <button
          type="button"
          class="${classes.join(' ')}"
          data-day="${displayDay}"
          data-in-month="${cell.inCurrentMonth ? '1' : '0'}"
          ${selectable ? '' : 'disabled'}
          ${isSelected ? 'aria-pressed="true"' : ''}
        >
          ${displayDay}
        </button>
      `;
        }
    }

    daysGridEl.innerHTML = html;
    bindDayEvents();
}

function renderTimeSlots() {
    const slotsGridEl = document.querySelector('.slots-grid');
    if (!slotsGridEl) return;

    const slots = getSlotsForSelectedDay();
    if (slots.length === 0) {
        slotsGridEl.innerHTML = '<p class="footer-text">Нет доступных слотов</p>';
        return;
    }

    const html = slots
        .map((slot) => {
            const isSelected = !slot.booked && state.selectedTime === slot.time;
            const classes = ['slot-btn'];
            if (slot.booked) classes.push('slot-btn--booked');
            if (isSelected) classes.push('slot-btn--selected');

            if (slot.booked) {
                return `
          <button
            type="button"
            class="${classes.join(' ')}"
            data-time="${slot.time}"
            disabled
            aria-disabled="true"
          >
            <span class="slot-time">${slot.time}</span>
            <span class="slot-status">Занято</span>
          </button>
        `;
            }

            return `
        <button
          type="button"
          class="${classes.join(' ')}"
          data-time="${slot.time}"
          ${isSelected ? 'aria-pressed="true"' : ''}
        >
          ${slot.time}
        </button>
      `;
        })
        .join('');

    slotsGridEl.innerHTML = html;
    bindSlotEvents();
}

function updateBottomBar() {
    const summaryEl = document.querySelector('.selection-summary');
    if (!summaryEl) return;

    if (state.selectedDay === null) {
        summaryEl.textContent = 'Выберите доступную дату и время';
        return;
    }

    const dateObj = new Date(state.currentYear, state.currentMonth, state.selectedDay);
    const weekdayName = DAYS_OF_WEEK_FULL[dateObj.getDay()];
    const monthGen = MONTHS_GENITIVE[state.currentMonth];
    const datePart = `${weekdayName}, ${state.selectedDay} ${monthGen} ${state.currentYear}`;
    const timePart = state.selectedTime ? state.selectedTime : 'время не выбрано';

    summaryEl.textContent = `${datePart} • ${timePart}`;
}

function onDayClick(event) {
    const btn = event.currentTarget;
    if (btn.disabled || btn.dataset.inMonth !== '1') return;

    const day = Number(btn.dataset.day);
    if (!isDateSelectable(day, state.currentMonth, state.currentYear, today)) return;

    state.selectedDay = day;
    state.selectedTime = null;

    renderCalendar();
    renderTimeSlots();
    updateBottomBar();
}

function onTimeSlotClick(event) {
    const btn = event.currentTarget;
    if (btn.disabled) return;

    const time = btn.dataset.time;
    state.selectedTime = time;

    renderTimeSlots();
    updateBottomBar();
}

function bindDayEvents() {
    const dayButtons = document.querySelectorAll('.days-grid .day-btn:not(:disabled)');
    dayButtons.forEach((btn) => {
        btn.addEventListener('click', onDayClick);
    });
}

function bindSlotEvents() {
    const slotButtons = document.querySelectorAll('.slots-grid .slot-btn:not(:disabled)');
    slotButtons.forEach((btn) => {
        btn.addEventListener('click', onTimeSlotClick);
    });
}

function setupMonthNavigation() {
    const navButtons = document.querySelectorAll('.calendar-controls .icon-btn');
    if (navButtons.length < 2) return;

    const [prevBtn, nextBtn] = navButtons;

    prevBtn.addEventListener('click', () => {
        state.currentMonth -= 1;
        if (state.currentMonth < 0) {
            state.currentMonth = 11;
            state.currentYear -= 1;
        }
        state.selectedDay = pickDefaultDayForMonth(state.currentYear, state.currentMonth);
        state.selectedTime = null;

        renderCalendar();
        renderTimeSlots();
        updateBottomBar();
    });

    nextBtn.addEventListener('click', () => {
        state.currentMonth += 1;
        if (state.currentMonth > 11) {
            state.currentMonth = 0;
            state.currentYear += 1;
        }
        state.selectedDay = pickDefaultDayForMonth(state.currentYear, state.currentMonth);
        state.selectedTime = null;

        renderCalendar();
        renderTimeSlots();
        updateBottomBar();
    });
}

function setupSubmitButton() {
    const submitBtn = document.querySelector('.submit-btn');
    if (!submitBtn) return;

    submitBtn.addEventListener('click', () => {
        if (state.selectedDay === null) {
            alert('Сначала выберите дату.');
            return;
        }
        if (!state.selectedTime) {
            alert('Выберите свободное время.');
            return;
        }
        const summaryEl = document.querySelector('.selection-summary');
        alert(`Запись оформлена: ${summaryEl ? summaryEl.textContent : ''}`);
    });
}

function init() {
    state.selectedDay = pickDefaultDayForMonth(state.currentYear, state.currentMonth);
    const initialSlots = getSlotsForSelectedDay();
    const firstFreeSlot = initialSlots.find((slot) => !slot.booked);
    state.selectedTime = firstFreeSlot ? firstFreeSlot.time : null;

    setupMonthNavigation();
    setupSubmitButton();
    renderCalendar();
    renderTimeSlots();
    updateBottomBar();
}

document.addEventListener('DOMContentLoaded', init);