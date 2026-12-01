import React from 'react';

export default function Header() {
    return (
        <>
            <header className="site-header">
                <div className="container header-inner">
                    <a href="#top" className="logo-box">LOGO</a>
                    <nav className="main-nav" aria-label="Основная навигация">
                        <a href="#masters" className="nav-link">Мастера</a>
                        <a href="#services" className="nav-link">Услуги</a>
                        <a href="#booking" className="nav-link nav-link--active">Запись</a>
                        <a href="#reviews" className="nav-link">Отзывы</a>
                        <a href="#contacts" className="nav-link">Контакты</a>
                    </nav>
                </div>
            </header>

            <section className="stepper-section" aria-label="Этапы записи">
                <div className="container stepper-list">
                    <div className="step-item step-item--done">
                        <span className="step-num">1</span>
                        <span className="step-line" />
                    </div>
                    <div className="step-item step-item--done">
                        <span className="step-num">2</span>
                        <span className="step-line" />
                    </div>
                    <div className="step-item step-item--current">
                        <span className="step-num">3</span>
                        <span className="step-line" />
                    </div>
                    <div className="step-item">
                        <span className="step-num">4</span>
                        <span className="step-line" />
                    </div>
                    <div className="step-item step-item--last">
                        <span className="step-num">5</span>
                    </div>
                </div>
            </section>
        </>
    );
}