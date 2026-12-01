import React from 'react';
import { DAYS_OF_WEEK, MONTHS_GENITIVE } from '../data/date';

export default function BookingBottomBar({
    currentYear,
    currentMonth,
    selectedDay,
    selectedTime,
    onContinue,
}) {
    let summaryText = 'Выберите доступную дату и время';

    if (selectedDay !== null) {
        const dateObj = new Date(currentYear, currentMonth, selectedDay);
        const weekdayName = DAYS_OF_WEEK[dateObj.getDay()];
        const monthGen = MONTHS_GENITIVE[currentMonth];
        const timePart = selectedTime ? selectedTime : 'время не выбрано';
        summaryText = `${weekdayName}, ${selectedDay} ${monthGen} ${currentYear} • ${timePart}`;
    }

    return (
        <div className="booking-footer-bar">
            <p className="selection-summary">{summaryText}</p>
            <button type="button" className="submit-btn" onClick={onContinue}>
                Продолжить
            </button>
        </div>
    );
}