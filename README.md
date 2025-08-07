# Мастер на все руки - Веб-сайт визитка

Профессиональный веб-сайт для универсального мастера, предоставляющего широкий спектр услуг: от ремонта техники до ремонта квартир.

## 🚀 Быстрый старт

### Требования
- Веб-браузер (Chrome, Firefox, Safari, Edge)
- Локальный веб-сервер (опционально для разработки)
- Текстовый редактор для настройки

### Установка

1. **Скачайте файлы**
   ```bash
   git clone [repository-url]
   cd master-on-all-hands
   ```

2. **Настройте конфигурацию**
   - Откройте `js/form-handler.js`
   - Замените `EMAILJS_CONFIG` на ваши данные
   - Обновите контактную информацию в `index.html`

3. **Запустите локально**
   ```bash
   # Используйте любой локальный сервер
   python -m http.server 8000
   # или
   npx serve .
   # или просто откройте index.html в браузере
   ```

## 📁 Структура проекта

```
master-on-all-hands/
├── index.html              # Главная страница
├── css/
│   ├── main.css           # Основные стили
│   ├── responsive.css     # Адаптивные стили
│   └── animations.css     # Анимации
├── js/
│   ├── main.js            # Основной JavaScript
│   ├── form-handler.js    # Обработка форм
│   ├── images-optimizer.js # Оптимизация изображений
│   └── portfolio-gallery.js # Галерея портфолио
├── images/                # Изображения (создать при необходимости)
├── manifest.json          # PWA конфигурация
├── service-worker.js      # Service Worker для PWA
├── robots.txt            # SEO настройки
├── sitemap.xml           # Карта сайта
└── README.md             # Этот файл
```

## 🎨 Настройка внешнего вида

### Цветовая схема
Измените CSS-переменные в `css/main.css`:

```css
:root {
  --primary-color: #2563eb;    /* Основной цвет */
  --secondary-color: #f59e0b;  /* Вторичный цвет */
  --accent-color: #10b981;     /* Акцентный цвет */
  --text-dark: #1f2937;        /* Темный текст */
  --text-light: #6b7280;       /* Светлый текст */
}
```

### Шрифты
Измените Google Fonts в `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Ваш-Шрифт:wght@400;500;600&display=swap" rel="stylesheet">
```

## 📞 Контактная информация

### EmailJS настройка
1. Зарегистрируйтесь на [EmailJS.com](https://www.emailjs.com)
2. Создайте новый сервис
3. Создайте email шаблон
4. Обновите настройки в `js/form-handler.js`:

```javascript
const EMAILJS_CONFIG = {
    serviceID: 'ваш-service-id',
    templateID: 'ваш-template-id',
    publicKey: 'ваш-public-key',
    toEmail: 'ваш-email@example.com'
};
```

### Контакты для обновления
- **Телефон**: Обновите в `index.html` (поиск: `tel:+7`)
- **WhatsApp**: Обновите в `js/form-handler.js` (поиск: `wa.me/`)
- **Адрес**: Обновите в `index.html` (раздел контактов)
- **Социальные сети**: Добавьте ссылки в футере

## 🖼️ Изображения

### Структура папки images/
```
images/
├── hero-bg.jpg           # Фоновое изображение героя
├── master-photo.jpg      # Фото мастера
├── portfolio/            # Примеры работ
│   ├── repair-tech/      # Ремонт техники
│   ├── repair-apartment/ # Ремонт квартир
│   ├── plumbing/         # Сантехника
│   ├── electric/        # Электрика
│   └── furniture/       # Сборка мебели
├── icons/               # Иконки PWA
│   ├── icon-192x192.png
│   └── icon-512x512.png
└── testimonials/        # Фото отзывов
```

### Оптимизация изображений
- Используйте формат WebP для современных браузеров
- JPEG для фотографий
- PNG для иконок и прозрачности
- Размеры: максимум 1920px по ширине

## 🎯 SEO настройки

### Мета-теги
В `index.html` обновите:

```html
<!-- Основные мета-теги -->
<title>Ваше Имя - Мастер на все руки</title>
<meta name="description" content="Описание ваших услуг">
<meta name="keywords" content="ремонт, техника, квартира, мастер">

<!-- Open Graph для соцсетей -->
<meta property="og:title" content="Ваше Имя - Мастер на все руки">
<meta property="og:description" content="Описание ваших услуг">
<meta property="og:image" content="https://ваш-сайт.com/images/hero-bg.jpg">
```

### Локальный SEO
1. Обновите `sitemap.xml` с вашим доменом
2. Настройте `robots.txt` для ваших нужд
3. Добавьте Google Analytics:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 📱 PWA настройка

### Установка как приложение
Сайт настроен как Progressive Web App:
- Может быть установлен на мобильные устройства
- Работает офлайн
- Имеет собственную иконку

### Настройка иконок
1. Создайте иконки размеров: 72x72, 96x96, 128x128, 144x144, 192x192, 384x384, 512x512
2. Поместите в папку `images/icons/`
3. Обновите пути в `manifest.json`

## 🔧 Дополнительные функции

### Галерея портфолио
- Фильтрация по категориям
- Модальный просмотр изображений
- Поддержка жестов на мобильных
- Навигация клавишами

### Форма обратной связи
- Валидация данных
- Маска телефона
- Автосохранение в localStorage
- WhatsApp кнопка
- EmailJS интеграция

### Анимации
- AOS (Animate On Scroll)
- Плавная прокрутка
- Параллакс эффекты
- Анимации загрузки

## 🚀 Деплой

### Хостинг опции
1. **GitHub Pages** (бесплатно)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin [your-repo-url]
   git push -u origin main
   ```

2. **Netlify** (drag & drop)
   - Загрузите ZIP архив на netlify.com

3. **Vercel** (автоматический деплой)
   - Подключите GitHub репозиторий

4. **Хостинг провайдеры**
   - Beget, Timeweb, Reg.ru и др.

### Настройка домена
1. Зарегистрируйте домен
2. Настройте DNS записи
3. Обновите пути в файлах на ваш домен

## 📊 Аналитика и отслеживание

### Google Analytics 4
Добавьте в `index.html`:

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Yandex Metrica
```html
<!-- Yandex.Metrika counter -->
<script type="text/javascript">
   (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
   m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
   (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
   ym(XXXXXXXX, "init", { clickmap:true, trackLinks:true, accurateTrackBounce:true });
</script>
```

## 🔧 Техническая поддержка

### Браузеры поддержки
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers

### Отладка
1. **Chrome DevTools** → Application → Service Workers
2. **Проверка PWA**: Lighthouse в DevTools
3. **Валидация HTML**: validator.w3.org
4. **Валидация CSS**: jigsaw.w3.org/css-validator

### Частые проблемы

**Форма не отправляется**
- Проверьте EmailJS настройки
- Убедитесь в правильности serviceID и templateID

**Изображения не загружаются**
- Проверьте пути к файлам
- Убедитесь в правильном регистре

**PWA не устанавливается**
- Проверьте HTTPS (обязательно)
- Проверьте manifest.json
- Проверьте иконки

## 📞 Контакты для поддержки

Если у вас возникли вопросы по настройке сайта:

1. Проверьте этот README
2. Изучите комментарии в коде
3. Проверьте консоль браузера на ошибки
4. Обратитесь к разработчику при необходимости

## 📄 Лицензия

Этот проект создан для персонального использования. 
Вы можете свободно использовать и модифицировать под свои нужды.

---

**Последнее обновление**: 19 декабря 2024 г.
**Версия**: 1.0.0