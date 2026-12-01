import React, { useMemo, useState } from 'react';
import Header from './components/Header';
import CalendarCard from './components/CalendarCard';
import TimeSlotsCard from './components/TimeSlotsCard';
import BookingBottomBar from './components/BookingBottomBar';
import Footer from './components/Footer';
import { DAYS_OF_WEEK, MONTHS_GENITIVE, isDateSelectable } from './data/date';

const INITIAL_SLOTS = [
    { time: '10:00', booked: false },
    { time: '11:00', booked: true },
    { time: '12:00', booked: false },
    { time: '13:00', booked: true },
    { time: '14:00', booked: false },
    { time: '15:30', booked: false },
    { time: '17:00', booked: false },
    { time: '18:30', booked: false },
];

function getDefaultDayForMonth(year, month, today) {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let day = 1; day <= daysInMonth; day++) {
        if (isDateSelectable(day, month, year, today)) {
            return day;
        }
    }
    return null;
}

function buildSlotsForDay(day) {
    if (day === null) return [];
    const extraBooked = day % 2 === 1;
    return INITIAL_SLOTS.map((slot, index) => ({
        ...slot,
        booked: slot.booked || (index === 2 && extraBooked),
    }));
}

export default function App() {
    const today = useMemo(() => {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        return d;
    }, []);

    const initialYear = today.getFullYear();
    const initialMonth = today.getMonth();
    const initialDay = getDefaultDayForMonth(initialYear, initialMonth, today);
    const initialDaySlots = buildSlotsForDay(initialDay);
    const firstFree = initialDaySlots.find((s) => !s.booked);

    const [currentYear, setCurrentYear] = useState(initialYear);
    const [currentMonth, setCurrentMonth] = useState(initialMonth);
    const [selectedDay, setSelectedDay] = useState(initialDay);
    const [selectedTime, setSelectedTime] = useState(firstFree ? firstFree.time : null);
    const [slots, setSlots] = useState(initialDaySlots);

    function handleSelectDay(day) {
        setSelectedDay(day);
        setSelectedTime(null);
        setSlots(buildSlotsForDay(day));
    }

    function handleSelectTime(time) {
        setSelectedTime(time);
    }

    function handlePrevMonth() {
        let nextMonth = currentMonth - 1;
        let nextYear = currentYear;
        if (nextMonth < 0) {
            nextMonth = 11;
            nextYear -= 1;
        }
        const nextDay = getDefaultDayForMonth(nextYear, nextMonth, today);
        setCurrentYear(nextYear);
        setCurrentMonth(nextMonth);
        setSelectedDay(nextDay);
        setSelectedTime(null);
        setSlots(buildSlotsForDay(nextDay));
    }

    function handleNextMonth() {
        let nextMonth = currentMonth + 1;
        let nextYear = currentYear;
        if (nextMonth > 11) {
            nextMonth = 0;
            nextYear += 1;
        }
        const nextDay = getDefaultDayForMonth(nextYear, nextMonth, today);
        setCurrentYear(nextYear);
        setCurrentMonth(nextMonth);
        setSelectedDay(nextDay);
        setSelectedTime(null);
        setSlots(buildSlotsForDay(nextDay));
    }

    function handleContinue() {
        if (selectedDay === null) {
            alert('Сначала выберите дату.');
            return;
        }
        if (!selectedTime) {
            alert('Выберите свободное время.');
            return;
        }
        const dateObj = new Date(currentYear, currentMonth, selectedDay);
        const weekdayName = DAYS_OF_WEEK[dateObj.getDay()];
        const monthGen = MONTHS_GENITIVE[currentMonth];
        alert(`Запись оформлена: ${weekdayName}, ${selectedDay} ${monthGen} ${currentYear} • ${selectedTime}`);
    }

    return (
        <div id="top">
            <Header />

            <main id="booking" className="booking-main">
                <div className="container">
                    <div className="page-heading">
                        <p className="page-kicker">Шаг 3 из 5</p>
                        <h1 className="page-title">Выберите дату и время визита</h1>
                    </div>

                    <div className="picker-grid">
                        <CalendarCard
                            currentYear={currentYear}
                            currentMonth={currentMonth}
                            selectedDay={selectedDay}
                            today={today}
                            onPrevMonth={handlePrevMonth}
                            onNextMonth={handleNextMonth}
                            onSelectDay={handleSelectDay}
                        />

                        <TimeSlotsCard
                            slots={slots}
                            selectedTime={selectedTime}
                            onSelectTime={handleSelectTime}
                        />
                    </div>

                    <BookingBottomBar
                        currentYear={currentYear}
                        currentMonth={currentMonth}
                        selectedDay={selectedDay}
                        selectedTime={selectedTime}
                        onContinue={handleContinue}
                    />
                </div>
            </main>

            <Footer />
        </div>
    );
}