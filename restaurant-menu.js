/* ═══════════════════════════════════════════════════════════════════════════
   BOSO × BARN BAR — Apple-Grade Interactive Restaurant Menu Sheet
   Ферма • Пекарня • Піца • Бар
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
    'use strict';

    const PDF_PATH = 'barn-bar-menu.pdf';

    const MENU_CATEGORIES = [
        {
            id: 'breakfast',
            pill: 'Сніданки',
            title: 'Сніданки',
            badge: 'Готуємо весь день',
            subtitle: 'Домашні фермерські сніданки без обмежень у часі',
            groups: [
                {
                    items: [
                        { name: 'Французький омлет', weight: '270 г', price: 350, desc: 'вершки, сіль, перець, оливкова олія, яйця, томати чері, огірки' },
                        { name: 'Скрембл з ковбаскою та овочами', weight: '402 г', price: 350, desc: 'яйця, пепероні, вершки, сметана, масло вершкове, перець, сіль, томати чері, огірки, рукола, оливкова олія' },
                        { name: 'Шакшука', weight: '450 г', price: 350, desc: 'соус пелаті, перець, сіль морська, яйце, оливкова олія' },
                        { name: 'Сирники', weight: '250 г', price: 350, desc: 'сирники, сметана' },
                        { name: 'Міні круасани з начинкою на вибір', weight: '165 г', price: 350, desc: 'соус ягідний (варення), згущене молоко, масло вершкове, масляні круасани' },
                        { name: 'Млинці з куркою', weight: '300 г', price: 350, desc: 'сметана, млинці з м’ясом' },
                        { name: 'Млинці з яблуком', weight: '250 г', price: 350, desc: 'сметана, млинці з яблуком' },
                        { name: 'Млинці з сиром', weight: '250 г', price: 350, desc: 'сметана, млинці з сиром' },
                        { name: 'Каша вівсяна', weight: '530 г', price: 350, desc: 'вівсяні пластівці, ягоди, моршинська негазована, мед, соус ягідний (варення), масло вершкове' },
                        { name: 'Гранола з грецьким йогуртом', weight: '325 г', price: 350, desc: 'гранола домашня, йогурт грецький фермерський, мед, ягоди' },
                        { name: 'Гранола з молоком', weight: '285 г', price: 350, desc: 'ягоди, молоко, гранола домашня' }
                    ]
                }
            ]
        },
        {
            id: 'pizza',
            pill: 'Піца з печі',
            title: 'Піца на дровах з помпейської печі',
            badge: 'Довга ферментація',
            subtitle: 'Авторська піца з живого вогню на тісті тривалої витримки',
            groups: [
                {
                    items: [
                        { name: 'Маргарита', weight: '553 г', price: 380, desc: 'орегано, соус пелаті, оливкова олія, базилік, моцарела, гауда' },
                        { name: 'Пепероні', weight: '593 г', price: 390, desc: 'пепероні, оливкова олія, орегано, соус пелаті, моцарела, гауда' },
                        { name: 'Салямі', weight: '488 г', price: 390, desc: 'салямі, соус пелаті, орегано, пармезан' },
                        { name: 'Чотири сири', weight: '500 г', price: 490, desc: 'моцарела, гауда, пармезан, дорблю, оливкова олія, вершки' },
                        { name: 'Дорблю та груша', weight: '580 г', price: 470, desc: 'моцарела, дорблю, груша, оливкова олія, вершки, пармезан' },
                        { name: 'Сирна з персиком', weight: '475 г', price: 470, desc: 'моцарела, персик, оливкова олія, пармезан, вершки' },
                        { name: 'Рікота, мед, горіх', weight: '480 г', price: 390, desc: 'моцарела, пармезан, мед, рікота, волоський горіх, вершки' },
                        { name: 'Курка гриби', weight: '561 г', price: 450, desc: 'орегано, гриби шампіньйони, гауда, оливкова олія, курка смажена, пармезан, вершки, моцарела' },
                        { name: 'З хамоном', weight: '563 г', price: 490, desc: 'хамон, соус пелаті, рукола, оливкова олія, пармезан, моцарела' },
                        { name: 'Бургер-піца', weight: '445 г', price: 490, desc: 'яловича котлета, моцарела, пармезан, гауда, томати пелаті, оливкова олія' }
                    ],
                    addonsTitle: 'Додатки для піци',
                    addons: [
                        { name: 'Пармезан', price: 30 },
                        { name: 'Оливки', price: 30 },
                        { name: 'Шампіньйони', price: 30 },
                        { name: 'Соус часниковий', price: 30 },
                        { name: 'Соус песто', price: 30 },
                        { name: 'Соус BBQ', price: 30 }
                    ]
                }
            ]
        },
        {
            id: 'mains',
            pill: 'Основні страви',
            title: 'Основні та перші страви',
            subtitle: 'Риба й морепродукти, домашня кухня та страви з помпейської печі',
            groups: [
                {
                    heading: 'Страви з риби та морепродуктів',
                    items: [
                        { name: 'Дорадо в часниково-оливковому соусі', weight: '450 г', price: 690, desc: 'дорадо філе, оливкова олія, часник, перець, сіль морська, томати чері, кабачок, рукола, баклажан' },
                        { name: 'Креветки в часниково-оливковому соусі', weight: '450 г', price: 650 }
                    ]
                },
                {
                    heading: 'Домашні страви',
                    items: [
                        { name: 'Куряче філе у вершково-грибному соусі', weight: '250 г', price: 450 },
                        { name: 'Вареники з м’ясом', weight: '345 г', price: 350, desc: 'сметана, вареники з курячим м’ясом, масло вершкове, сіль, перець' },
                        { name: 'Вареники з вишнею', weight: '320 г', price: 350, desc: 'вареники з вишнею, сметана, мед' },
                        { name: 'Пельмені', weight: '250 г', price: 350, desc: 'пельмені 15 шт' },
                        { name: 'Котлети курячі', weight: '180 г', price: 350, desc: 'котлети курячі 2 шт' },
                        { name: 'Плов', weight: '320 г', price: 350 },
                        { name: 'Пюре картопляне', weight: '200 г', price: 200, desc: 'пюре картопляне, масло вершкове' }
                    ]
                },
                {
                    heading: 'Перші страви',
                    items: [
                        { name: 'Борщ по-домашньому', weight: '450 г', price: 390 },
                        { name: 'Мінестроне', weight: '300 г', price: 310 },
                        { name: 'Бульйон', weight: '315 г', price: 290 }
                    ]
                },
                {
                    heading: 'З помпейської печі · під замовлення',
                    items: [
                        { name: 'Борщ з печі', weight: '2 л', price: 2000, tag: 'Для компанії', desc: 'готується у помпейській печі під попереднє замовлення' }
                    ]
                }
            ]
        },
        {
            id: 'starters',
            pill: 'Салати й пекарня',
            title: 'Салати, закуски та пекарня',
            subtitle: 'Свіжі овочі, гастрономічні дошки до напоїв і теплий хліб власної випічки',
            groups: [
                {
                    heading: 'Салати',
                    items: [
                        { name: 'Салат грецький', weight: '360 г', price: 250, desc: 'томати, огірки, перець червоний, лимон, оливки, перець, фета, оливкова олія' },
                        { name: 'Цезар з куркою', weight: '170 г', price: 250, desc: 'салат айсберг, салат ромен, соус цезар, томати чері' },
                        { name: 'Домашній із сезонних овочів', weight: '330 г', price: 290, desc: 'томати чері, огірки, перець, цибуля зелена, оливкова олія, сіль морська, перець червоний' }
                    ]
                },
                {
                    heading: 'Закуски до напоїв',
                    items: [
                        { name: 'М’ясна дошка', weight: '650 г', price: 950 },
                        { name: 'Сирна дошка', weight: '550 г', price: 900 },
                        { name: 'Оливки та в’ялені томати', weight: '250 г', price: 450 }
                    ]
                },
                {
                    heading: 'Хліб власної пекарні',
                    items: [
                        { name: 'Паляниця', weight: '900 г', price: 200 },
                        { name: 'Фокачча з оливковою олією та орегано', weight: '160 г', price: 100 },
                        { name: 'Грісіні з травами', weight: '110 г', price: 90 }
                    ]
                }
            ]
        },
        {
            id: 'desserts',
            pill: 'Солодке',
            title: 'Солодке',
            subtitle: 'Десерти до кави та трав’яного чаю',
            groups: [
                {
                    items: [
                        { name: 'Тарт з ягодами та ванільним морозивом', weight: '170 г', price: 290 },
                        { name: 'Тірамісу', weight: '110 г', price: 290 },
                        { name: 'Морозиво з ягодами та топінгом', weight: '220 г', price: 220 }
                    ]
                }
            ]
        },
        {
            id: 'coffee',
            pill: 'Кава та чай',
            title: 'Кавова та чайна карта',
            subtitle: 'Спешелті кава, матча, какао та крафтові трав’яні збори',
            groups: [
                {
                    heading: 'Кавова карта',
                    items: [
                        { name: 'Рістрето', weight: '15 мл', price: 85 },
                        { name: 'Еспресо', weight: '30 мл', price: 80 },
                        { name: 'Допіо', weight: '60 мл', price: 160 },
                        { name: 'Американо', weight: '130 мл', price: 180 },
                        { name: 'Флет Вайт', weight: '150 мл', price: 180 },
                        { name: 'Капучино', weight: '150 мл', price: 150 },
                        { name: 'Великий капучино', weight: '200 мл', price: 200 },
                        { name: 'Лате', weight: '250 мл', price: 160 },
                        { name: 'Раф-кава', weight: '150 мл', price: 130 },
                        { name: 'Кава в джедзві', weight: '100 мл', price: 150 },
                        { name: 'Фільтр-кава', weight: '250 мл', price: 120 }
                    ],
                    addonsTitle: 'Додатки до кави',
                    addons: [
                        { name: 'Рослинне молоко (мигдальне / кокосове)', price: 50 },
                        { name: 'Безлактозне молоко', price: 30 },
                        { name: 'Додатковий сироп', price: 25 }
                    ]
                },
                {
                    heading: 'Матча та какао',
                    items: [
                        { name: 'Матча чай', weight: '90 мл', price: 220 },
                        { name: 'Матча Лате', weight: '200 мл', price: 250 },
                        { name: 'Какао', weight: '200 мл', price: 200 }
                    ]
                },
                {
                    heading: 'Чайна карта',
                    items: [
                        { name: 'Королівський Ерл Грей', weight: '500 мл', price: 130 },
                        { name: 'Assam Special чорний', weight: '500 мл', price: 130 },
                        { name: 'Нахабний фруктовий', weight: '500 мл', price: 130, desc: 'ягідний мікс' },
                        { name: 'Класичний зелений', weight: '500 мл', price: 120, desc: 'маофен' },
                        { name: 'Чай зелений сенча', weight: '500 мл', price: 130 },
                        { name: 'Чай зелений з жасміном', weight: '500 мл', price: 130 },
                        { name: 'Чай Ройбуш', weight: '500 мл', price: 130 }
                    ]
                },
                {
                    heading: 'Крафтові трав’яні чаї «Зіллярні»',
                    items: [
                        { name: 'Фірмове трав’яне зілля', weight: '500 мл', price: 130 }
                    ]
                }
            ]
        },
        {
            id: 'draft',
            pill: 'На розлив',
            title: 'Напої та пиво на розлив',
            subtitle: 'Домашній узвар, компот, прохолодний квас та розливне пиво',
            groups: [
                {
                    heading: 'Квас та лимонади на розлив',
                    items: [
                        { name: 'Компот', weight: '300 мл', price: 130 },
                        { name: 'Узвар', weight: '300 мл', price: 100 },
                        {
                            name: 'Квас Тарас',
                            variants: [
                                { vol: '0,33 л', price: 50 },
                                { vol: '0,5 л', price: 80 },
                                { vol: '1 л', price: 160 },
                                { vol: '1,5 л', price: 240 }
                            ]
                        }
                    ]
                },
                {
                    heading: 'Пиво на розлив',
                    items: [
                        {
                            name: 'Grimbergen Blonde',
                            variants: [
                                { vol: '0,33 л', price: 130 },
                                { vol: '0,5 л', price: 210 },
                                { vol: '1 л', price: 420 },
                                { vol: '1,5 л', price: 630 }
                            ]
                        },
                        {
                            name: 'Grimbergen Blanche',
                            variants: [
                                { vol: '0,33 л', price: 130 },
                                { vol: '0,5 л', price: 210 },
                                { vol: '1 л', price: 420 },
                                { vol: '1,5 л', price: 630 }
                            ]
                        },
                        {
                            name: 'Grimbergen Double Ambree',
                            variants: [
                                { vol: '0,33 л', price: 130 },
                                { vol: '0,5 л', price: 210 },
                                { vol: '1 л', price: 420 },
                                { vol: '1,5 л', price: 630 }
                            ]
                        },
                        {
                            name: 'Веселий Батяр',
                            desc: 'світле нефільтроване',
                            variants: [
                                { vol: '0,33 л', price: 80 },
                                { vol: '0,5 л', price: 130 },
                                { vol: '1 л', price: 260 },
                                { vol: '1,5 л', price: 390 }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: 'bar',
            pill: 'Бар і кальян',
            title: 'Барна карта та кальяни',
            badge: 'Подача — 50 мл',
            subtitle: 'Крафтові настоянки власного виробництва, міцний алкоголь та авторські кальяни',
            groups: [
                {
                    heading: 'Крафтові настоянки власного виробництва',
                    items: [
                        { name: '«Первак»', weight: '50 мл', price: 150, tag: 'Крафт' },
                        { name: '«Хріновуха»', weight: '50 мл', price: 150, tag: 'Крафт' },
                        { name: '«Обліпиха»', weight: '50 мл', price: 150, tag: 'Крафт' },
                        { name: '«Смородина»', weight: '50 мл', price: 150, tag: 'Крафт' }
                    ]
                },
                {
                    heading: 'Віски',
                    items: [
                        { name: 'Glenfiddich 12 Single Malt', weight: '50 мл', price: 480 },
                        { name: 'The Macallan 12 YO Single Malt', weight: '50 мл', price: 450 },
                        { name: 'Jameson Irish Whiskey', weight: '50 мл', price: 150 }
                    ]
                },
                {
                    heading: 'Текіла та джин',
                    items: [
                        { name: 'Gran Corralejo Anejo Tequila', weight: '50 мл', price: 700 },
                        { name: 'Olmeca Blanco/Gold', weight: '50 мл', price: 150 },
                        { name: 'Hendrick’s Gin', weight: '50 мл', price: 390 },
                        { name: 'Gordon’s London Dry Gin', weight: '50 мл', price: 150 }
                    ]
                },
                {
                    heading: 'Коньяк, ром та горілка',
                    items: [
                        { name: 'Hennessy V.S.O.P.', weight: '50 мл', price: 650, desc: 'коньяк' },
                        { name: 'Captain Morgan Spiced Rum', weight: '50 мл', price: 150, desc: 'ром' },
                        { name: 'Koskenkorva Vodka', weight: '50 мл', price: 150, desc: 'горілка' }
                    ]
                },
                {
                    heading: 'Лікери та настоянки',
                    items: [
                        { name: 'Baileys Original', weight: '50 мл', price: 180 },
                        { name: 'Jagermeister', weight: '50 мл', price: 150 },
                        { name: 'Cointreau', weight: '50 мл', price: 150 },
                        { name: 'Aperol', weight: '50 мл', price: 100 }
                    ]
                },
                {
                    heading: 'Кальяни',
                    items: [
                        { name: 'Класичний кальян', price: 450, desc: 'смаки та авторські мікси запитуйте у бармена' }
                    ]
                }
            ]
        }
    ];

    function formatPrice(n) {
        return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₴';
    }

    function escapeHtml(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function normalizeSearch(s) {
        return String(s || '')
            .toLowerCase()
            .replace(/[’'`«»"]/g, '')
            .trim();
    }

    function triggerHapticClick() {
        if (typeof window.playClick === 'function') {
            try { window.playClick(); } catch (e) {}
        }
    }

    function injectStyles() {
        if (document.getElementById('boso-barn-menu-styles')) return;
        const style = document.createElement('style');
        style.id = 'boso-barn-menu-styles';
        style.textContent = `
            .bbm-overlay {
                position: fixed;
                inset: 0;
                z-index: 10050;
                display: flex;
                align-items: flex-end;
                justify-content: center;
                background: rgba(16, 22, 16, 0.48);
                backdrop-filter: blur(18px) saturate(165%);
                -webkit-backdrop-filter: blur(18px) saturate(165%);
                opacity: 0;
                visibility: hidden;
                pointer-events: none;
                transition: opacity 0.36s cubic-bezier(0.32, 0.72, 0, 1), visibility 0.36s;
                overscroll-behavior: contain;
            }
            .bbm-overlay.is-open {
                opacity: 1;
                visibility: visible;
                pointer-events: auto;
            }

            .bbm-sheet {
                position: relative;
                width: 100%;
                height: 92dvh;
                max-height: 92dvh;
                background: #F7F5F2;
                border-radius: 28px 28px 0 0;
                box-shadow:
                    0 1px 0 rgba(255, 255, 255, 0.85) inset,
                    0 -18px 60px rgba(12, 18, 12, 0.24);
                display: flex;
                flex-direction: column;
                overflow: hidden;
                transform: translate3d(0, 104%, 0);
                transition: transform 0.46s cubic-bezier(0.32, 0.72, 0, 1);
                will-change: transform;
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
                color: #1A1A1A;
            }
            .bbm-overlay.is-open .bbm-sheet {
                transform: translate3d(0, 0, 0);
            }

            /* ── TOP BAR & DRAG HANDLE ── */
            .bbm-topbar {
                position: relative;
                flex-shrink: 0;
                background: rgba(247, 245, 242, 0.86);
                backdrop-filter: blur(20px) saturate(180%);
                -webkit-backdrop-filter: blur(20px) saturate(180%);
                border-bottom: 1px solid rgba(229, 225, 220, 0.85);
                z-index: 8;
                user-select: none;
            }
            .bbm-drag-zone {
                padding: 10px 16px 10px;
                touch-action: none;
            }
            .bbm-handle {
                width: 38px;
                height: 4.5px;
                border-radius: 99px;
                background: rgba(26, 26, 26, 0.18);
                margin: 0 auto 10px;
            }
            .bbm-header-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
            }
            .bbm-mini-brand {
                display: flex;
                align-items: center;
                gap: 10px;
                min-width: 0;
            }
            .bbm-mini-emblem {
                width: 34px;
                height: 34px;
                border-radius: 10px;
                background: linear-gradient(180deg, #3A4F35 0%, #273723 100%);
                color: #F7F5F2;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                box-shadow: 0 4px 12px rgba(42, 58, 38, 0.22);
            }
            .bbm-mini-emblem svg {
                width: 20px;
                height: 20px;
                display: block;
            }
            .bbm-mini-copy {
                display: flex;
                flex-direction: column;
                min-width: 0;
            }
            .bbm-mini-title {
                font-size: 15px;
                font-weight: 700;
                letter-spacing: 0.04em;
                color: #1A1A1A;
                line-height: 1.15;
            }
            .bbm-mini-sub {
                font-size: 11px;
                font-weight: 500;
                color: #6B7280;
                letter-spacing: 0.02em;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }

            .bbm-header-actions {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                flex-shrink: 0;
            }
            .bbm-pdf-chip {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                height: 34px;
                padding: 0 12px;
                border-radius: 99px;
                background: rgba(255, 255, 255, 0.85);
                border: 1px solid rgba(58, 79, 53, 0.14);
                color: #3A4F35;
                font-size: 12px;
                font-weight: 600;
                text-decoration: none;
                box-shadow: 0 2px 8px rgba(18, 26, 18, 0.05);
                transition: transform 0.16s ease, background 0.16s ease;
            }
            .bbm-pdf-chip:hover {
                background: #FFFFFF;
            }
            .bbm-pdf-chip:active {
                transform: scale(0.95);
            }
            .bbm-pdf-chip svg {
                width: 14px;
                height: 14px;
                stroke: currentColor;
                fill: none;
                stroke-width: 2;
            }
            .bbm-close-btn {
                width: 34px;
                height: 34px;
                border-radius: 50%;
                border: 1px solid rgba(26, 26, 26, 0.08);
                background: rgba(232, 228, 222, 0.78);
                color: #1A1A1A;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: transform 0.16s ease, background 0.16s ease;
                padding: 0;
            }
            .bbm-close-btn:hover {
                background: rgba(220, 215, 208, 0.95);
            }
            .bbm-close-btn:active {
                transform: scale(0.92);
            }
            .bbm-close-btn svg {
                width: 16px;
                height: 16px;
                stroke: currentColor;
                fill: none;
                stroke-width: 2.3;
            }

            /* ── SEARCH + PILLS NAV ── */
            .bbm-controls {
                padding: 0 16px 12px;
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            .bbm-search-wrap {
                position: relative;
                display: flex;
                align-items: center;
            }
            .bbm-search-icon {
                position: absolute;
                left: 12px;
                width: 16px;
                height: 16px;
                color: #8A8D86;
                pointer-events: none;
            }
            .bbm-search-input {
                width: 100%;
                height: 38px;
                padding: 0 36px 0 36px;
                border-radius: 12px;
                border: 1px solid rgba(58, 79, 53, 0.12);
                background: rgba(255, 255, 255, 0.88);
                font-family: inherit;
                font-size: 14px;
                font-weight: 500;
                color: #1A1A1A;
                outline: none;
                transition: border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
                -webkit-appearance: none;
            }
            .bbm-search-input::placeholder {
                color: #8E928B;
                font-weight: 400;
            }
            .bbm-search-input:focus {
                background: #FFFFFF;
                border-color: rgba(58, 79, 53, 0.42);
                box-shadow: 0 0 0 3px rgba(58, 79, 53, 0.1);
            }
            .bbm-search-clear {
                position: absolute;
                right: 8px;
                width: 22px;
                height: 22px;
                border-radius: 50%;
                border: none;
                background: rgba(107, 114, 128, 0.2);
                color: #4B5563;
                display: none;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                padding: 0;
            }
            .bbm-search-clear.is-visible {
                display: inline-flex;
            }
            .bbm-search-clear svg {
                width: 12px;
                height: 12px;
                stroke: currentColor;
                fill: none;
                stroke-width: 2.5;
            }

            .bbm-tabs {
                display: flex;
                align-items: center;
                gap: 7px;
                overflow-x: auto;
                scrollbar-width: none;
                -ms-overflow-style: none;
                margin: 0 -16px;
                padding: 0 16px;
                scroll-behavior: smooth;
            }
            .bbm-tabs::-webkit-scrollbar {
                display: none;
            }
            .bbm-tab {
                flex-shrink: 0;
                height: 32px;
                padding: 0 14px;
                border-radius: 99px;
                border: 1px solid rgba(58, 79, 53, 0.12);
                background: rgba(255, 255, 255, 0.76);
                color: #4B5563;
                font-family: inherit;
                font-size: 12.5px;
                font-weight: 600;
                letter-spacing: -0.01em;
                cursor: pointer;
                transition: all 0.2s cubic-bezier(0.32, 0.72, 0, 1);
                white-space: nowrap;
            }
            .bbm-tab:hover {
                background: #FFFFFF;
                color: #1A1A1A;
            }
            .bbm-tab:active {
                transform: scale(0.95);
            }
            .bbm-tab.is-active {
                background: #3A4F35;
                border-color: #3A4F35;
                color: #FFFFFF;
                box-shadow: 0 4px 12px rgba(58, 79, 53, 0.24);
            }

            /* ── SCROLLABLE BODY ── */
            .bbm-body {
                position: relative;
                flex: 1 1 auto;
                overflow-y: auto;
                -webkit-overflow-scrolling: touch;
                padding: 16px 16px calc(34px + env(safe-area-inset-bottom, 0px));
                scroll-behavior: smooth;
            }

            /* ── EDITORIAL HERO CARD ── */
            .bbm-hero {
                position: relative;
                overflow: hidden;
                border-radius: 22px;
                padding: 22px 20px 18px;
                margin-bottom: 22px;
                background:
                    radial-gradient(120% 120% at 100% 0%, rgba(222, 184, 135, 0.22) 0%, rgba(222, 184, 135, 0) 58%),
                    linear-gradient(145deg, #233120 0%, #161F15 100%);
                color: #F7F5F2;
                box-shadow: 0 14px 34px rgba(20, 30, 19, 0.16);
            }
            .bbm-hero-top {
                display: flex;
                align-items: center;
                gap: 15px;
                margin-bottom: 14px;
            }
            .bbm-hero-mark {
                width: 54px;
                height: 54px;
                border-radius: 16px;
                background: rgba(255, 255, 255, 0.08);
                border: 1px solid rgba(255, 255, 255, 0.15);
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                backdrop-filter: blur(8px);
            }
            .bbm-hero-mark svg {
                width: 32px;
                height: 32px;
                display: block;
            }
            .bbm-hero-eyebrow {
                font-size: 10.5px;
                font-weight: 600;
                text-transform: uppercase;
                letter-spacing: 0.18em;
                color: #D8B98E;
                margin-bottom: 3px;
            }
            .bbm-hero-title {
                font-size: 24px;
                font-weight: 700;
                letter-spacing: 0.06em;
                line-height: 1.1;
                color: #FFFFFF;
            }
            .bbm-hero-sub {
                margin-top: 4px;
                font-size: 11.5px;
                font-weight: 500;
                letter-spacing: 0.11em;
                color: rgba(247, 245, 242, 0.74);
            }
            .bbm-hero-tags {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
            }
            .bbm-hero-tag {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                padding: 5px 10px;
                border-radius: 99px;
                background: rgba(255, 255, 255, 0.09);
                border: 1px solid rgba(255, 255, 255, 0.11);
                font-size: 11px;
                font-weight: 500;
                color: rgba(255, 255, 255, 0.9);
            }
            .bbm-hero-tag::before {
                content: '✦';
                font-size: 9px;
                color: #D8B98E;
            }

            /* ── SECTIONS & DISH CARDS ── */
            .bbm-section {
                margin-bottom: 28px;
                scroll-margin-top: 12px;
            }
            .bbm-sec-head {
                margin-bottom: 12px;
                padding: 0 2px;
            }
            .bbm-sec-title-row {
                display: flex;
                align-items: center;
                flex-wrap: wrap;
                gap: 8px;
            }
            .bbm-sec-title {
                font-size: 20px;
                font-weight: 700;
                letter-spacing: -0.02em;
                color: #1A1A1A;
                line-height: 1.2;
            }
            .bbm-sec-badge {
                display: inline-flex;
                align-items: center;
                padding: 4px 10px;
                border-radius: 99px;
                background: rgba(58, 79, 53, 0.1);
                color: #3A4F35;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.02em;
            }
            .bbm-sec-sub {
                margin-top: 4px;
                font-size: 12.5px;
                color: #6B7280;
                line-height: 1.4;
            }

            .bbm-group {
                margin-bottom: 16px;
            }
            .bbm-group:last-child {
                margin-bottom: 0;
            }
            .bbm-group-heading {
                font-size: 11px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.12em;
                color: #7D827A;
                margin: 14px 2px 8px;
            }

            .bbm-grid {
                display: grid;
                grid-template-columns: 1fr;
                gap: 8px;
            }

            .bbm-card {
                background: #FFFFFF;
                border: 1px solid rgba(229, 225, 220, 0.92);
                border-radius: 16px;
                padding: 13px 15px;
                box-shadow: 0 4px 14px rgba(18, 26, 18, 0.03);
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                gap: 6px;
                transition: border-color 0.18s ease, box-shadow 0.18s ease;
            }
            .bbm-card:hover {
                border-color: rgba(58, 79, 53, 0.24);
                box-shadow: 0 8px 22px rgba(18, 26, 18, 0.06);
            }
            .bbm-card--wide {
                grid-column: 1 / -1;
            }
            .bbm-card-top {
                display: flex;
                align-items: flex-start;
                justify-content: space-between;
                gap: 12px;
            }
            .bbm-card-title-wrap {
                min-width: 0;
                flex: 1;
            }
            .bbm-card-name {
                font-size: 15px;
                font-weight: 650;
                color: #1A1A1A;
                line-height: 1.3;
                letter-spacing: -0.01em;
            }
            .bbm-item-tag {
                display: inline-block;
                vertical-align: middle;
                margin-left: 6px;
                padding: 2px 7px;
                border-radius: 6px;
                background: #F3EFE8;
                color: #7A5833;
                font-size: 10.5px;
                font-weight: 700;
                letter-spacing: 0.02em;
            }
            .bbm-card-meta {
                display: inline-flex;
                align-items: baseline;
                gap: 8px;
                flex-shrink: 0;
                white-space: nowrap;
                font-variant-numeric: tabular-nums;
            }
            .bbm-card-weight {
                font-size: 12px;
                font-weight: 500;
                color: #8A8D86;
            }
            .bbm-card-price {
                font-size: 15px;
                font-weight: 700;
                color: #2C3D28;
                background: #F3F6EF;
                padding: 3px 9px;
                border-radius: 9px;
            }
            .bbm-card-desc {
                font-size: 12.5px;
                line-height: 1.45;
                color: #6B7280;
            }

            /* Multi-volume chips (Beer / Kvass) */
            .bbm-variants {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 6px;
                margin-top: 6px;
            }
            .bbm-variant {
                background: #F8F7F4;
                border: 1px solid rgba(58, 79, 53, 0.1);
                border-radius: 11px;
                padding: 7px 6px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 2px;
                font-variant-numeric: tabular-nums;
            }
            .bbm-variant-vol {
                font-size: 11px;
                font-weight: 500;
                color: #6B7280;
            }
            .bbm-variant-price {
                font-size: 13.5px;
                font-weight: 700;
                color: #2C3D28;
            }

            /* Add-ons Card */
            .bbm-addons {
                margin-top: 10px;
                padding: 13px 15px;
                border-radius: 16px;
                background: linear-gradient(180deg, #F3F6EF 0%, #EEF3E9 100%);
                border: 1px solid rgba(58, 79, 53, 0.14);
            }
            .bbm-addons-title {
                font-size: 11px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.1em;
                color: #3A4F35;
                margin-bottom: 9px;
            }
            .bbm-addons-list {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
            }
            .bbm-addon-pill {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 5px 10px;
                border-radius: 10px;
                background: rgba(255, 255, 255, 0.92);
                border: 1px solid rgba(58, 79, 53, 0.1);
                font-size: 12px;
                font-weight: 500;
                color: #1A1A1A;
                font-variant-numeric: tabular-nums;
            }
            .bbm-addon-pill strong {
                color: #3A4F35;
                font-weight: 700;
            }

            /* Food Pairing Footer Card */
            .bbm-footer-card {
                margin-top: 8px;
                padding: 18px;
                border-radius: 20px;
                background: #FFFFFF;
                border: 1px solid rgba(229, 225, 220, 0.95);
                display: flex;
                flex-direction: column;
                gap: 12px;
                text-align: center;
            }
            .bbm-pairing-badge {
                align-self: center;
                font-size: 10.5px;
                font-weight: 700;
                letter-spacing: 0.14em;
                text-transform: uppercase;
                color: #3A4F35;
                background: #F3F6EF;
                padding: 4px 10px;
                border-radius: 99px;
            }
            .bbm-pairing-text {
                font-size: 13px;
                line-height: 1.5;
                color: #4B5563;
                max-width: 440px;
                margin: 0 auto;
            }
            .bbm-thanks {
                font-size: 11.5px;
                font-weight: 600;
                letter-spacing: 0.06em;
                text-transform: uppercase;
                color: #8A8D86;
            }

            /* Empty Search State */
            .bbm-empty {
                display: none;
                padding: 44px 20px;
                text-align: center;
            }
            .bbm-empty.is-visible {
                display: block;
            }
            .bbm-empty-title {
                font-size: 16px;
                font-weight: 700;
                color: #1A1A1A;
                margin-bottom: 6px;
            }
            .bbm-empty-sub {
                font-size: 13px;
                color: #6B7280;
                margin-bottom: 14px;
            }
            .bbm-empty-btn {
                height: 36px;
                padding: 0 16px;
                border-radius: 99px;
                border: none;
                background: #3A4F35;
                color: #FFFFFF;
                font-family: inherit;
                font-size: 13px;
                font-weight: 600;
                cursor: pointer;
            }

            @media (max-width: 370px) {
                .bbm-variants {
                    grid-template-columns: repeat(2, 1fr);
                }
            }

            /* ── DESKTOP APPLE MODAL PRESENTATION ── */
            @media (min-width: 768px) {
                .bbm-overlay {
                    align-items: center;
                    padding: 24px;
                }
                .bbm-sheet {
                    max-width: 820px;
                    height: min(88vh, 860px);
                    max-height: min(88vh, 860px);
                    border-radius: 28px;
                    border: 1px solid rgba(255, 255, 255, 0.65);
                    box-shadow:
                        0 1px 0 rgba(255, 255, 255, 0.9) inset,
                        0 32px 90px rgba(10, 16, 10, 0.34);
                    transform: scale(0.95) translate3d(0, 18px, 0);
                    opacity: 0;
                    transition:
                        transform 0.38s cubic-bezier(0.32, 0.72, 0, 1),
                        opacity 0.3s ease;
                }
                .bbm-overlay.is-open .bbm-sheet {
                    transform: scale(1) translate3d(0, 0, 0);
                    opacity: 1;
                }
                .bbm-handle {
                    display: none;
                }
                .bbm-drag-zone {
                    padding: 16px 24px 12px;
                }
                .bbm-controls {
                    padding: 0 24px 14px;
                }
                .bbm-tabs {
                    margin: 0 -24px;
                    padding: 0 24px;
                }
                .bbm-body {
                    padding: 22px 24px 32px;
                }
                .bbm-hero {
                    padding: 26px 26px 22px;
                }
                .bbm-hero-title {
                    font-size: 28px;
                }
                .bbm-grid {
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 10px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function getBarnLogoSvg() {
        return `<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M6.5 29.5V13.2L18 5.5L29.5 13.2V29.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M13.5 28C13.1 25.1 14.9 23.1 14.4 20.2C14.1 18.4 12.9 16.9 13.8 14.6" stroke="#D8B98E" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M18 28.5C17.5 24.8 19.7 22.4 19.1 18.8C18.7 16.5 17.3 14.8 18.4 12" stroke="currentColor" stroke-width="1.95" stroke-linecap="round"/>
            <path d="M22.5 28C22.1 25.1 23.9 23.1 23.4 20.2C23.1 18.4 21.9 16.9 22.8 14.6" stroke="#D8B98E" stroke-width="1.8" stroke-linecap="round"/>
        </svg>`;
    }

    function renderItemsHtml(items) {
        return items.map((item) => {
            const hasVariants = Array.isArray(item.variants) && item.variants.length > 0;
            const searchBlob = normalizeSearch(
                [item.name, item.desc || '', item.tag || '', item.weight || ''].join(' ')
            );
            const cardClass = hasVariants ? 'bbm-card bbm-card--wide' : 'bbm-card';
            const tagHtml = item.tag ? `<span class="bbm-item-tag">${escapeHtml(item.tag)}</span>` : '';

            let metaHtml = '';
            if (!hasVariants) {
                metaHtml = `<div class="bbm-card-meta">
                    ${item.weight ? `<span class="bbm-card-weight">${escapeHtml(item.weight)}</span>` : ''}
                    ${item.price != null ? `<span class="bbm-card-price">${formatPrice(item.price)}</span>` : ''}
                </div>`;
            }

            const descHtml = item.desc
                ? `<div class="bbm-card-desc">${escapeHtml(item.desc)}</div>`
                : '';

            let variantsHtml = '';
            if (hasVariants) {
                variantsHtml = `<div class="bbm-variants">
                    ${item.variants.map((v) => `
                        <div class="bbm-variant">
                            <span class="bbm-variant-vol">${escapeHtml(v.vol)}</span>
                            <span class="bbm-variant-price">${formatPrice(v.price)}</span>
                        </div>
                    `).join('')}
                </div>`;
            }

            return `<article class="${cardClass}" data-search="${escapeHtml(searchBlob)}">
                <div class="bbm-card-top">
                    <div class="bbm-card-title-wrap">
                        <div class="bbm-card-name">${escapeHtml(item.name)}${tagHtml}</div>
                    </div>
                    ${metaHtml}
                </div>
                ${descHtml}
                ${variantsHtml}
            </article>`;
        }).join('');
    }

    function renderSectionsHtml() {
        return MENU_CATEGORIES.map((cat) => {
            const groupsHtml = cat.groups.map((grp) => {
                const headingHtml = grp.heading
                    ? `<div class="bbm-group-heading">${escapeHtml(grp.heading)}</div>`
                    : '';
                const addonsHtml = Array.isArray(grp.addons) && grp.addons.length
                    ? `<div class="bbm-addons" data-search="${escapeHtml(normalizeSearch(grp.addonsTitle + ' ' + grp.addons.map((a) => a.name).join(' ')))}">
                        <div class="bbm-addons-title">${escapeHtml(grp.addonsTitle || 'Додатки')}</div>
                        <div class="bbm-addons-list">
                            ${grp.addons.map((a) => `<span class="bbm-addon-pill">${escapeHtml(a.name)} <strong>+${formatPrice(a.price)}</strong></span>`).join('')}
                        </div>
                    </div>`
                    : '';
                return `<div class="bbm-group" data-group-heading="${escapeHtml(normalizeSearch(grp.heading || ''))}">
                    ${headingHtml}
                    <div class="bbm-grid">${renderItemsHtml(grp.items)}</div>
                    ${addonsHtml}
                </div>`;
            }).join('');

            return `<section class="bbm-section" id="bbm-sec-${cat.id}" data-cat-id="${cat.id}" data-cat-title="${escapeHtml(normalizeSearch(cat.title + ' ' + cat.pill))}">
                <div class="bbm-sec-head">
                    <div class="bbm-sec-title-row">
                        <h3 class="bbm-sec-title">${escapeHtml(cat.title)}</h3>
                        ${cat.badge ? `<span class="bbm-sec-badge">${escapeHtml(cat.badge)}</span>` : ''}
                    </div>
                    ${cat.subtitle ? `<p class="bbm-sec-sub">${escapeHtml(cat.subtitle)}</p>` : ''}
                </div>
                ${groupsHtml}
            </section>`;
        }).join('');
    }

    let overlayEl = null;
    let sheetEl = null;
    let bodyEl = null;
    let searchInputEl = null;
    let searchClearEl = null;
    let emptyStateEl = null;
    let heroEl = null;
    let footerCardEl = null;
    let prevBodyOverflow = '';
    let prevHtmlOverflow = '';
    let isOpen = false;
    let programmaticScrollUntil = 0;

    function ensureDom() {
        if (overlayEl) return;
        injectStyles();

        overlayEl = document.createElement('div');
        overlayEl.className = 'bbm-overlay';
        overlayEl.id = 'bosoRestaurantMenuModal';
        overlayEl.setAttribute('role', 'dialog');
        overlayEl.setAttribute('aria-modal', 'true');
        overlayEl.setAttribute('aria-label', 'Меню ресторану BARN BAR');

        const tabsHtml = MENU_CATEGORIES.map((cat, idx) => `
            <button type="button" class="bbm-tab${idx === 0 ? ' is-active' : ''}" data-target="${cat.id}">
                ${escapeHtml(cat.pill)}
            </button>
        `).join('');

        overlayEl.innerHTML = `
            <div class="bbm-sheet">
                <div class="bbm-topbar">
                    <div class="bbm-drag-zone" id="bbmDragZone">
                        <div class="bbm-handle"></div>
                        <div class="bbm-header-row">
                            <div class="bbm-mini-brand">
                                <span class="bbm-mini-emblem">${getBarnLogoSvg()}</span>
                                <div class="bbm-mini-copy">
                                    <span class="bbm-mini-title">BARN BAR</span>
                                    <span class="bbm-mini-sub">Меню ресторану BOSO</span>
                                </div>
                            </div>
                            <div class="bbm-header-actions">
                                <a class="bbm-pdf-chip" href="${PDF_PATH}" target="_blank" rel="noopener noreferrer" aria-label="Відкрити PDF-меню">
                                    <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/></svg>
                                    <span>PDF</span>
                                </a>
                                <button type="button" class="bbm-close-btn" id="bbmCloseBtn" aria-label="Закрити меню">
                                    <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="bbm-controls">
                        <div class="bbm-search-wrap">
                            <svg class="bbm-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <circle cx="11" cy="11" r="7.5"/><path d="m20 20-3.6-3.6"/>
                            </svg>
                            <input type="search" class="bbm-search-input" id="bbmSearchInput" placeholder="Пошук страв, піци або напоїв…" autocomplete="off" spellcheck="false">
                            <button type="button" class="bbm-search-clear" id="bbmSearchClear" aria-label="Очистити пошук">
                                <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                            </button>
                        </div>
                        <div class="bbm-tabs" id="bbmTabs">${tabsHtml}</div>
                    </div>
                </div>

                <div class="bbm-body" id="bbmBody">
                    <div class="bbm-hero" id="bbmHero">
                        <div class="bbm-hero-top">
                            <div class="bbm-hero-mark">${getBarnLogoSvg()}</div>
                            <div>
                                <div class="bbm-hero-eyebrow">Ресторан на території BOSO</div>
                                <h2 class="bbm-hero-title">BARN BAR</h2>
                                <div class="bbm-hero-sub">ФЕРМА • ПЕКАРНЯ • ПІЦА • БАР</div>
                            </div>
                        </div>
                        <div class="bbm-hero-tags">
                            <span class="bbm-hero-tag">З дров’яної печі</span>
                            <span class="bbm-hero-tag">Власна пекарня</span>
                            <span class="bbm-hero-tag">Локальні фермерські продукти</span>
                            <span class="bbm-hero-tag">Напої на розлив</span>
                        </div>
                    </div>

                    <div id="bbmSectionsWrap">
                        ${renderSectionsHtml()}
                    </div>

                    <div class="bbm-empty" id="bbmEmptyState">
                        <div class="bbm-empty-title">Нічого не знайдено</div>
                        <div class="bbm-empty-sub">Спробуйте іншу назву страви або інгредієнт</div>
                        <button type="button" class="bbm-empty-btn" id="bbmResetSearchBtn">Показати все меню</button>
                    </div>

                    <div class="bbm-footer-card" id="bbmFooterCard">
                        <span class="bbm-pairing-badge">Food Pairing • Рекомендація бармена</span>
                        <p class="bbm-pairing-text">Наші бармени з радістю допоможуть підібрати ідеальне поєднання напоїв до кожної страви з помпейської печі.</p>
                        <div class="bbm-thanks">Дякуємо, що обираєте BARN BAR!</div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(overlayEl);

        sheetEl = overlayEl.querySelector('.bbm-sheet');
        bodyEl = overlayEl.querySelector('#bbmBody');
        searchInputEl = overlayEl.querySelector('#bbmSearchInput');
        searchClearEl = overlayEl.querySelector('#bbmSearchClear');
        emptyStateEl = overlayEl.querySelector('#bbmEmptyState');
        heroEl = overlayEl.querySelector('#bbmHero');
        footerCardEl = overlayEl.querySelector('#bbmFooterCard');

        // Close interactions
        overlayEl.addEventListener('click', (e) => {
            if (e.target === overlayEl) closeRestaurantMenu();
        });
        overlayEl.querySelector('#bbmCloseBtn').addEventListener('click', () => {
            closeRestaurantMenu();
        });
        overlayEl.querySelector('.bbm-pdf-chip').addEventListener('click', () => {
            triggerHapticClick();
        });

        // Category pills click -> smooth scroll
        const tabsWrap = overlayEl.querySelector('#bbmTabs');
        tabsWrap.addEventListener('click', (e) => {
            const btn = e.target.closest('.bbm-tab');
            if (!btn) return;
            triggerHapticClick();
            const catId = btn.getAttribute('data-target');
            if (searchInputEl.value) {
                searchInputEl.value = '';
                applySearchFilter('');
            }
            setActiveTab(catId);
            const sec = overlayEl.querySelector('#bbm-sec-' + catId);
            if (sec && bodyEl) {
                programmaticScrollUntil = Date.now() + 650;
                const top = sec.offsetTop - 8;
                bodyEl.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
            }
        });

        // Scroll spy on bodyEl
        bodyEl.addEventListener('scroll', () => {
            if (Date.now() < programmaticScrollUntil) return;
            if (searchInputEl && searchInputEl.value.trim()) return;
            const sections = overlayEl.querySelectorAll('.bbm-section');
            const threshold = bodyEl.scrollTop + 90;
            let currentId = MENU_CATEGORIES[0].id;
            sections.forEach((sec) => {
                if (sec.offsetTop <= threshold) {
                    currentId = sec.getAttribute('data-cat-id');
                }
            });
            setActiveTab(currentId);
        }, { passive: true });

        // Live search
        searchInputEl.addEventListener('input', () => {
            applySearchFilter(searchInputEl.value);
        });
        searchClearEl.addEventListener('click', () => {
            triggerHapticClick();
            searchInputEl.value = '';
            applySearchFilter('');
            searchInputEl.focus();
        });
        overlayEl.querySelector('#bbmResetSearchBtn').addEventListener('click', () => {
            triggerHapticClick();
            searchInputEl.value = '';
            applySearchFilter('');
        });

        // Mobile swipe-down-to-dismiss on top drag zone
        setupSwipeToDismiss(overlayEl.querySelector('#bbmDragZone'));

        // Keyboard Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isOpen) {
                closeRestaurantMenu();
            }
        });
    }

    function setActiveTab(catId) {
        if (!overlayEl) return;
        const tabsWrap = overlayEl.querySelector('#bbmTabs');
        const buttons = tabsWrap.querySelectorAll('.bbm-tab');
        buttons.forEach((btn) => {
            const active = btn.getAttribute('data-target') === catId;
            if (active !== btn.classList.contains('is-active')) {
                btn.classList.toggle('is-active', active);
                if (active) {
                    const left = btn.offsetLeft - tabsWrap.clientWidth / 2 + btn.offsetWidth / 2;
                    tabsWrap.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
                }
            }
        });
    }

    function applySearchFilter(rawQuery) {
        const q = normalizeSearch(rawQuery);
        searchClearEl.classList.toggle('is-visible', q.length > 0);
        if (heroEl) heroEl.style.display = q ? 'none' : '';
        if (footerCardEl) footerCardEl.style.display = q ? 'none' : '';

        let totalMatches = 0;
        const sections = overlayEl.querySelectorAll('.bbm-section');
        sections.forEach((sec) => {
            const catMatch = q && (sec.getAttribute('data-cat-title') || '').includes(q);
            let secMatches = 0;

            const groups = sec.querySelectorAll('.bbm-group');
            groups.forEach((grp) => {
                const grpMatch = q && (grp.getAttribute('data-group-heading') || '').includes(q);
                let grpMatches = 0;

                grp.querySelectorAll('.bbm-card').forEach((card) => {
                    const hay = card.getAttribute('data-search') || '';
                    const match = !q || catMatch || grpMatch || hay.includes(q);
                    card.style.display = match ? '' : 'none';
                    if (match) grpMatches++;
                });

                const addons = grp.querySelector('.bbm-addons');
                if (addons) {
                    const addonHay = addons.getAttribute('data-search') || '';
                    const addonMatch = !q || catMatch || addonHay.includes(q);
                    addons.style.display = addonMatch ? '' : 'none';
                    if (addonMatch) grpMatches++;
                }

                grp.style.display = grpMatches > 0 ? '' : 'none';
                secMatches += grpMatches;
            });

            sec.style.display = secMatches > 0 ? '' : 'none';
            totalMatches += secMatches;
        });

        emptyStateEl.classList.toggle('is-visible', q.length > 0 && totalMatches === 0);
        if (bodyEl) bodyEl.scrollTop = 0;
    }

    function setupSwipeToDismiss(dragZone) {
        if (!dragZone) return;
        let startY = 0;
        let currentY = 0;
        let startTime = 0;
        let dragging = false;

        dragZone.addEventListener('touchstart', (e) => {
            if (window.innerWidth >= 768) return;
            if (e.target.closest('button, a, input')) return;
            const t = e.touches[0];
            startY = t.clientY;
            currentY = startY;
            startTime = Date.now();
            dragging = true;
            sheetEl.style.transition = 'none';
        }, { passive: true });

        dragZone.addEventListener('touchmove', (e) => {
            if (!dragging) return;
            currentY = e.touches[0].clientY;
            const delta = Math.max(0, currentY - startY);
            sheetEl.style.transform = `translate3d(0, ${delta}px, 0)`;
        }, { passive: true });

        function endDrag() {
            if (!dragging) return;
            dragging = false;
            sheetEl.style.transition = '';
            const delta = currentY - startY;
            const elapsed = Math.max(1, Date.now() - startTime);
            const velocity = delta / elapsed;
            sheetEl.style.transform = '';
            if (delta > 110 || (delta > 40 && velocity > 0.65)) {
                closeRestaurantMenu();
            }
        }

        dragZone.addEventListener('touchend', endDrag);
        dragZone.addEventListener('touchcancel', endDrag);
    }

    function openRestaurantMenu(e) {
        if (e && typeof e.preventDefault === 'function') e.preventDefault();
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        if (typeof window.closeBrandInfoMenu === 'function') {
            try { window.closeBrandInfoMenu(); } catch (err) {}
        }
        triggerHapticClick();
        ensureDom();
        if (isOpen) return;
        isOpen = true;

        prevBodyOverflow = document.body.style.overflow;
        prevHtmlOverflow = document.documentElement.style.overflow;
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';

        requestAnimationFrame(() => {
            overlayEl.classList.add('is-open');
        });
    }

    function closeRestaurantMenu() {
        if (!overlayEl || !isOpen) return;
        triggerHapticClick();
        isOpen = false;
        overlayEl.classList.remove('is-open');
        document.body.style.overflow = prevBodyOverflow;
        document.documentElement.style.overflow = prevHtmlOverflow;
    }

    window.openRestaurantMenu = openRestaurantMenu;
    window.closeRestaurantMenu = closeRestaurantMenu;

    // Support direct URL opening (?menu=1 or #menu)
    window.addEventListener('DOMContentLoaded', () => {
        try {
            const params = new URLSearchParams(window.location.search);
            if (params.get('menu') === '1' || window.location.hash === '#menu') {
                openRestaurantMenu();
            }
        } catch (e) {}
    });
})();
