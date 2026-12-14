if (new URLSearchParams(location.search).get("lang") === "ru") {
    const ru = {
        title: "Ligyb — разработчик игр и движков на C# | rpwrn",
        description: "Портфолио Ligyb. Разрабатываю космический рогалик rpwrn на C# и OpenGL, делаю игры на Unity и участвую в разработке Space Station 14.",
        navigation: "Навигация",
        about: "Обо мне",
        experience: "Опыт",
        projects: "Проекты",
        skills: "Навыки",
        language: "Язык",
        avatar: "Аватар Ligyb",
        greeting: "Привет, я",
        role: "C#-разработчик / Game & Engine Developer",
        intro: "Пишу игровые системы, дебаг-инструменты и графику на C#",
        background: "Делал Unity-игры для коммерческого использования, а также работал над мультиплеерными проектами",
        email: "Почта",
        freelance: "Фриланс-разработчик",
        clients: "Частные заказы",
        unity: "Разрабатывал коммерческие игры на Unity",
        games: "Делал образовательные игры, платформеры, симуляторы и квесты",
        api: "Интегрировал сторонние API в проекты на Unity",
        game_dev: "Разработка игр",
        developer: "C#-разработчик",
        sunrise: "Работал с серверной и клиентской частью, шейдерами, фиксил баги и закрывал способы абьюза",
        gradients: "Система градиентов ↗",
        arrivals: "Шаттлы прибытия ↗",
        midi: "Защита MIDI ↗",
        spellward: "Геймплейные механики, UI, системы пользовательского контента и визуальные эффекты",
        paintings: "Картины и книги ↗",
        trading: "Торговля ↗",
        sea: "Визуал моря ↗",
        mobs: "Ездовые мобы ↗",
        richtext: "Исправил интерактивные теги в RichText и OutputPanel",
        merged: "Принятый PR ↗",
        engine_dev: "Разработка движков",
        networking: "Сетевой код",
        rpwrn_alt: "Космическая сцена из rpwrn",
        rpwrn: "2D космический экшен-рогалик, который пишу практически с нуля",
        rpwrn_features: "Собственный OpenGL-рендерер, система частиц и инструменты отладки во время работы игры",
        ss14_alt: "Сцена из Space Station 14",
        contributor: "Контрибьютор",
        ss14: "Контрибьючу в несколько проектов вокруг Space Station 14: крупные серверные форки и RobustToolbox - C# движок самой игры",
        richtext_link: "Правка RichText (PR #5428)",
        open_source: "Открытый код",
        balls_alt: "Сцена из Balls Engine",
        balls: "Экспериментальный движок на C# с ECS, event bus, DI, сериализацией, рефлексией и кодогенерацией через Roslyn",
        balls_status: "Перерождён в rpwrn",
        bot_alt: "Логотип бота",
        bot: "Большой верифицированный Discord-бот на Python, который я несколько лет развивал для собственного сообщества",
        bot_features: "Умеет перезагружать модули без полного рестарта, обновляться через Git и менять конфигурацию на лету. Также есть AI-чат, модерация и куча более мелких систем",
        survivor_alt: "Геймплей Space Survivor",
        survivor: "Прототип vampire-like на Unity с модульным оружием, модификаторами предметов, волнами врагов и эффектами чёрной дыры",
        attributes: "Для проекта также написана целая система атрибутов для Unity Editor",
        editor_tools: "Инструменты редактора",
        sandbox_alt: "Сцена из физической песочницы",
        sandbox: "Небольшая 2D-физическая песочница на Python",
        sandbox_features: "Есть компонентная система объектов, физика на Pymunk, инвентарь и внутриигровая консоль с debug-командами",
        physics: "Физика",
        core: "Основа",
        game_group: "Разработка игр",
        gameplay: "Игровые системы",
        physics2d: "2D-физика",
        graphics: "Графика",
        extra: "Дополнительно"
    };

    document.documentElement.lang = "ru";
    document.getElementById("lang-eng").classList.remove("selected");
    document.getElementById("lang-ru").classList.add("selected");

    for (const element of document.querySelectorAll("[data-i18n]")) {
        const text = ru[element.dataset.i18n];
        if (element.hasAttribute("aria-label")) element.setAttribute("aria-label", text);
        else if (element.tagName === "IMG") element.alt = text;
        else if (element.tagName === "META") element.content = text;
        else element.textContent = text;
    }

    const url = "https://ligyb.is-a.dev/?lang=ru";
    document.querySelector('link[rel="canonical"]').href = url;
    document.querySelector('[property="og:url"]').content = url;
    document.querySelector('[property="og:locale"]').content = "ru_RU";

    const schema = document.querySelector('script[type="application/ld+json"]');
    const profile = JSON.parse(schema.textContent);
    profile.url = url;
    profile.hasPart.url = url + "#rpwrn";
    profile.mainEntity.alternateName.push("Лигуб");
    schema.textContent = JSON.stringify(profile);
}
