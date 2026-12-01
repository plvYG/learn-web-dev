import React from 'react';

export default function Footer() {
    return (
        <footer id="contacts" className="site-footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <span className="logo-box">LOGO</span>
                        <p className="footer-desc">
                            Мужская парикмахерская и барбершоп: точные стрижки, уход за бородой и удобная онлайн-запись.
                        </p>
                    </div>

                    <div className="footer-col">
                        <h3 className="footer-heading">Режим работы</h3>
                        <p className="footer-text">Ежедневно с 10:00 до 21:00</p>
                        <p className="footer-text">Без перерыва и выходных</p>
                    </div>

                    <div className="footer-col">
                        <h3 className="footer-heading">Контакты</h3>
                        <p className="footer-text">ул. Ленина, 24</p>
                        <p className="footer-text">+7 (900) 000-00-00</p>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© 2026 Барбершоп. Все права защищены.</span>
                    <span>Политика конфиденциальности</span>
                </div>
            </div>
        </footer>
    );
}