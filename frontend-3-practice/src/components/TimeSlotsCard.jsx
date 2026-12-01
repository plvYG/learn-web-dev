import React from 'react';

export default function TimeSlotsCard({ slots, selectedTime, onSelectTime }) {
    return (
        <section className="slots-card" aria-label="Доступное время">
            <h2 className="card-title">Доступное время</h2>

            <div className="slots-grid">
                {slots.map((slot) => {
                    const isSelected = !slot.booked && selectedTime === slot.time;
                    const classNames = ['slot-btn'];
                    if (slot.booked) classNames.push('slot-btn--booked');
                    if (isSelected) classNames.push('slot-btn--selected');

                    if (slot.booked) {
                        return (
                            <button
                                key={slot.time}
                                type="button"
                                className={classNames.join(' ')}
                                disabled
                                aria-disabled="true"
                            >
                                <span className="slot-time">{slot.time}</span>
                                <span className="slot-status">Занято</span>
                            </button>
                        );
                    }

                    return (
                        <button
                            key={slot.time}
                            type="button"
                            className={classNames.join(' ')}
                            aria-pressed={isSelected ? 'true' : undefined}
                            onClick={() => onSelectTime(slot.time)}
                        >
                            {slot.time}
                        </button>
                    );
                })}
            </div>
        </section>
    );
}