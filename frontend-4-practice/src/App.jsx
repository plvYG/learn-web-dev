import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import CalendarCard from './components/CalendarCard';
import TimeSlotsCard from './components/TimeSlotsCard';
import BookingBottomBar from './components/BookingBottomBar';
import Footer from './components/Footer';
import { fetchSlots, fetchToday } from './api';
import { DAYS_OF_WEEK, MONTHS_GENITIVE, isDateSelectable } from './data/date';

function getDefaultDayForMonth(year, month, todayDate) {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let day = 1; day <= daysInMonth; day++) {
        if (isDateSelectable(day, month, year, todayDate)) {
            return day;
        }
    }
    return null;
}

export default function App() {
    const [today, setToday] = useState(null);
    const [todayLoading, setTodayLoading] = useState(true);
    const [todayError, setTodayError] = useState(null);

    const [currentYear, setCurrentYear] = useState(2026);
    const [currentMonth, setCurrentMonth] = useState(0);
    const [selectedDay, setSelectedDay] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);

    const [slots, setSlots] = useState([]);
    const [slotsLoading, setSlotsLoading] = useState(false);
    const [slotsError, setSlotsError] = useState(null);

    useEffect(() => {
        let active = true;
        setTodayLoading(true);
        setTodayError(null);

        fetchToday()
            .then((data) => {
                if (!active) return;
                const serverToday = new Date(data.year, data.month, data.day);
                serverToday.setHours(0, 0, 0, 0);

                setToday(serverToday);
                setCurrentYear(data.year);
                setCurrentMonth(data.month);
                setSelectedDay(data.day);
                setSelectedTime(null);
                setTodayLoading(false);
            })
            .catch((err) => {
                if (!active) return;
                setTodayError(err.message || 'Не удалось загрузить данные календаря');
                setTodayLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        if (todayLoading || todayError || selectedDay === null) return;

        let active = true;
        const requestedYear = currentYear;
        const requestedMonth = currentMonth;
        const requestedDay = selectedDay;

        setSlotsLoading(true);
        setSlotsError(null);

        fetchSlots({ day: requestedDay, month: requestedMonth, year: requestedYear })
            .then((data) => {
                if (!active) return;
                // Защита от гонок: проверяем, что ответ соответствует текущей выбранной дате
                if (
                    data &&
                    data.date &&
                    (data.date.year !== requestedYear ||
                        data.date.month !== requestedMonth ||
                        data.date.day !== requestedDay)
                ) {
                    return;
                }
                const loadedSlots = Array.isArray(data.slots) ? data.slots : [];
                setSlots(loadedSlots);
                const firstFree = loadedSlots.find(
                    (s) => !(s.booked === true || s.available === false)
                );
                setSelectedTime(firstFree ? firstFree.time : null);
                setSlotsLoading(false);
            })
            .catch((err) => {
                if (!active) return;
                setSlotsError(err.message || 'Не удалось загрузить слоты');
                setSlots([]);
                setSlotsLoading(false);
            });

        return () => {
            active = false;
        };
    }, [todayLoading, todayError, currentYear, currentMonth, selectedDay]);

    function handleSelectDay(day) {
        setSelectedDay(day);
        setSelectedTime(null);
    }

    function handlePrevMonth() {
        if (!today) return;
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
    }

    function handleNextMonth() {
        if (!today) return;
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
        alert(
            `Запись оформлена: ${weekdayName}, ${selectedDay} ${monthGen} ${currentYear} • ${selectedTime}`
        );
    }

    return (
        <div id="top">
            <Header />

            <main id="booking" className="booking-main">
                <div className="container">
                    <div className="page-heading">
                        <p className="page-kicker">Шаг 4 из 5</p>
                        <h1 className="page-title">Выберите дату и время визита</h1>
                    </div>

                    {todayLoading && <p className="footer-text">Загрузка…</p>}

                    {!todayLoading && todayError && <p className="footer-text">{todayError}</p>}

                    {!todayLoading && !todayError && (
                        <>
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
                                    loading={slotsLoading}
                                    error={slotsError}
                                    onSelectTime={setSelectedTime}
                                />
                            </div>

                            <BookingBottomBar
                                currentYear={currentYear}
                                currentMonth={currentMonth}
                                selectedDay={selectedDay}
                                selectedTime={selectedTime}
                                onContinue={handleContinue}
                            />
                        </>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}