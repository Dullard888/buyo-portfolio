Русский · [English](README.en.md)

# Studio.dev

Портфолио разработчика с [галереей из 22 демосайтов](websites.html), [кейсами](cases.html) и [примерами автоматизации](bots.html). Сайт написан на HTML, CSS и JavaScript.

## С чего начать

На странице репозитория нажмите **Code → Download ZIP**. Распакуйте архив целиком. В Windows откройте папку с файлом `index.html`, введите `powershell` в адресной строке Проводника и нажмите Enter. Команда `Get-ChildItem` должна показать этот файл. Если видите только одну папку, откройте её и повторите шаг.

Выполняйте команды по порядку. При ошибке остановитесь и проверьте раздел с решениями внизу. Команды PowerShell предназначены для Windows, блоки Bash — для терминала Linux.

## Локальный запуск

Распакуйте архив и откройте [index.html](index.html) двойным щелчком. Устанавливать зависимости и запускать сервер не нужно. Для загрузки внешних шрифтов и части фотографий понадобится интернет.

Попробуйте открыть [архитектурное бюро](examples/architect_mono/), [кофейню](examples/coffee_brut/) или [отель](examples/hotel_velvet/) через галерею. Общие стили находятся в [styles.css](styles.css), сценарии — в [script.js](script.js).

## Контакты и настройки

В публичной версии убраны личные ссылки на мессенджеры. [Форма](contact.html) готовит текст заявки для копирования. Автоматической отправки нет. Переменные окружения не используются, что отмечено в [.env.example](.env.example). Не размещайте ключи в публичном каталоге.

## Ubuntu 24.04 LTS

Для чистой установки нужен пользователь с правами `sudo`. Откройте терминал или подключитесь по SSH. Скопируйте HTTPS-адрес из **Code → HTTPS** на GitHub. Введите его после команды `read`. Для закрытого репозитория используйте аккаунт с доступом и настроенный Git или перенесите распакованный архив и пропустите клонирование.

```bash
cat /etc/os-release
sudo apt update
sudo apt install -y git nginx curl
cd ~
read -rp "GitHub HTTPS URL: " REPO_URL
git clone "$REPO_URL" buyo-portfolio
cd buyo-portfolio
ls -a
```

Проверьте, что в списке есть `README.md` и `.env.example`. При повторном запуске клонировать проект заново не нужно.

## Публикация на Ubuntu Server 24.04 LTS

Начните в папке проекта после клонирования по инструкции выше. Нужны отдельный домен или поддомен, его DNS-запись A с публичным IPv4 сервера и доступ извне по HTTP и HTTPS. Если есть запись AAAA, она тоже должна вести на этот сервер. Ниже используется новый сайт Nginx. На машине с готовой конфигурацией не перезаписывайте существующий сайт.

### 1. Подготовьте файлы сайта

Скопируйте только публичные файлы. На сервере не нужны Python, Node.js или Docker.

```bash
sudo mkdir -p /var/www/studio
sudo cp -R assets examples *.html *.css *.js /var/www/studio/
ls /var/www/studio/index.html
```

### 2. Настройте домен и HTTPS

Введите своё доменное имя без протокола и пути. Выполните блоки в одном сеансе Bash. Сначала Nginx покажет временную страницу. После подтверждения домена Certbot установит сертификат.

```bash
sudo apt install -y certbot python3-certbot-nginx
read -rp "Domain: " DOMAIN
getent hosts "$DOMAIN"
sudo mkdir -p /var/www/buyo-portfolio-setup
echo "Setup OK" | sudo tee /var/www/buyo-portfolio-setup/index.html
CONF=/etc/nginx/sites-available/buyo-portfolio
sudo tee "$CONF" >/dev/null <<EOF
server {
    server_name $DOMAIN;
    root /var/www/buyo-portfolio-setup;
    index index.html;
}
EOF
sudo ln -s "$CONF" /etc/nginx/sites-enabled/buyo-portfolio
sudo nginx -t && sudo systemctl reload nginx
curl "http://$DOMAIN/"
```

Ожидается `Setup OK`. Если видите другой сайт, проверьте DNS и имя домена. Продолжайте только после успешной проверки. Укажите почту для сертификата и ответьте на вопросы Certbot.

```bash
sudo certbot --nginx --redirect -d "$DOMAIN"
sudo nano "$CONF"
```

В блоке `server` с сертификатом найдите строку `root /var/www/buyo-portfolio-setup;`. Замените только её следующей строкой. Оставьте перенаправление HTTP и параметры сертификата без изменений.

```nginx
root /var/www/studio;
```

В nano нажмите Ctrl+O, Enter, затем Ctrl+X. Проверьте конфигурацию перед перезагрузкой.

```bash
sudo nginx -t && sudo systemctl reload nginx
curl -I "https://$DOMAIN/"
sudo certbot renew --dry-run
```

Ожидается **200**. Откройте сайт на телефоне, выберите пример в галерее и проверьте форму. Отправки сообщения на сервер не происходит.

## Обновление и устранение ошибок

В папке исходников выполните `git pull --ff-only` или распакуйте новую версию отдельно. Сохраните копию действующего сайта и повторите копирование из первого шага. Проверьте страницу в приватном окне браузера. Старые файлы, которых больше нет в новой версии, при копировании останутся на сервере.

| Проблема | Решение |
| --- | --- |
| Стартовая страница Nginx | Проверьте server_name и DNS |
| Не загружаются стили | Сверьте имена файлов с учётом регистра и расположение styles.css |
| Ошибка 404 в галерее | Скопируйте examples целиком с подпапками |
| Нет письма после заполнения | Скопируйте подготовленный текст вручную. Почтового сервера нет |
