RDB.add({
  "id": "2026-10-kaspersky-php2shell",
  "vendor": "kaspersky-securelist",
  "title": "Critical RCE vulnerabilities in PHP (CVE-2026-109618, CVE-2026-109619)",
  "title_ru": "Критические RCE-уязвимости в PHP (CVE-2026-109618, CVE-2026-109619)",
  "url": "https://securelist.com/tr/php2shell-critical-vulnerabilities-in-php/121596/",
  "pdf_url": "",
  "published": "2026-10-21",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "PHP",
    "RCE",
    "веб-серверы",
    "утечка эксплойта",
    "детектирование"
  ],
  "sectors": [
    "Кросс-отраслевой",
    "Интернет-сервисы"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Kaspersky разобрала две критические уязвимости ядра PHP (CVSS 9.2), детали которых и эксплойт PHP2Shell утекли в сеть до окончания эмбарго. Они позволяют без аутентификации выполнить код на любом PHP-приложении через обработку multipart/form-data и session.upload_progress; затронуты PHP 5, 7 и 8.",
  "summary": "20 октября 2026 г. команда PHP объявила об экстренном выпуске, 21 октября вышли исправления. Выпуск ускорили, потому что сведения об уязвимостях CVE-2026-109618 и CVE-2026-109619 появились на Hacker News до снятия эмбарго, а в сети распространился эксплойт, неофициально названный PHP2Shell; в утёкшем видео он демонстрировался на WordPress, MediaWiki, phpBB, Magento, Joomla, Laravel, Symfony, Drupal и WHMCS. Ошибки типа use-after-free и повреждения памяти в обработке multipart/form-data вместе с механизмом session.upload_progress находятся в ядре PHP, поэтому исправить их можно только обновлением интерпретатора. Затронуты версии начиная с 5.4.0; помимо поддерживаемых веток 8.2–8.5 выпущены бэкпорты для 7.4, 8.0 и 8.1. По оценке Sansec, массовая эксплуатация могла начаться в течение 15 минут после выхода патча. Kaspersky описывает временные меры и правила обнаружения в EDR, KATA, SIEM и MDR.",
  "key_findings": [
    "Две уязвимости ядра PHP с оценкой CVSS 9.2 дают удалённое выполнение кода без аутентификации с правами процесса PHP.",
    "Затронуты PHP 5, 7 и 8 (начиная с 5.4.0); исправления выпущены 21.10.2026, в том числе для неподдерживаемых 7.4, 8.0 и 8.1.",
    "Детали и эксплойт PHP2Shell утекли до окончания эмбарго, что вынудило выпустить экстренное обновление.",
    "Код приложения уязвимость не закрывает: нужен апдейт самого PHP; до него помогает отключение session.upload_progress и блокировка multipart-запросов.",
    "По оценке Sansec, массовая эксплуатация могла начаться в течение 15 минут после выхода патча."
  ],
  "stats": [
    {
      "value": "9.2",
      "label": "оценка CVSS каждой из двух уязвимостей"
    },
    {
      "value": "15 мин",
      "label": "ожидаемое время до начала массовой эксплуатации (Sansec)"
    },
    {
      "value": "9",
      "label": "популярных платформ в демонстрации эксплойта"
    }
  ],
  "actors": [],
  "malware": [
    "PHP2Shell"
  ],
  "cves": [
    "CVE-2026-109618",
    "CVE-2026-109619"
  ],
  "ttps": [
    {
      "id": "T1190",
      "name": "Exploit Public-Facing Application"
    },
    {
      "id": "T1505.003",
      "name": "Server Software Component: Web Shell"
    },
    {
      "id": "T1059.004",
      "name": "Command and Scripting Interpreter: Unix Shell"
    }
  ],
  "recommendations": [
    "Инвентаризировать все системы на PHP (веб-серверы, панели управления, стороннее ПО) и немедленно установить исправления.",
    "До обновления отключить session.upload_progress.enabled и блокировать multipart-запросы на nginx/Apache, при необходимости временно изолировать PHP-приложения.",
    "Перевести серверы с неподдерживаемыми версиями (8.1 и ниже) на актуальную ветку PHP.",
    "Мониторить запуск оболочек и создание исполняемых файлов и скриптов веб-сервером в каталогах приложений."
  ],
  "why_it_matters": "PHP лежит в основе огромного числа сайтов и CMS, в том числе в России; утечка эксплойта до патча сжимает окно реагирования до минут.",
  "source_note": "Выжимка по первоисточнику — публикации Kaspersky на Securelist от 21.10.2026 (обновлена 22–23.10.2026). Подлинность утёкшей демонстрации эксплойта на момент публикации независимо не подтверждалась.",
  "en": {
    "tldr": "Kaspersky analysed two critical PHP core vulnerabilities (CVSS 9.2) whose details and the PHP2Shell exploit leaked before the embargo ended. They allow unauthenticated code execution on any PHP application via multipart/form-data handling and session.upload_progress; PHP 5, 7 and 8 are affected.",
    "summary": "On 20 October 2026 the PHP team announced an emergency release, and patches shipped on 21 October. The release was expedited because details of CVE-2026-109618 and CVE-2026-109619 appeared on Hacker News before the embargo lifted, and an exploit unofficially named PHP2Shell circulated online; a leaked video showed it working on WordPress, MediaWiki, phpBB, Magento, Joomla, Laravel, Symfony, Drupal and WHMCS. The use-after-free and memory corruption flaws in multipart/form-data handling together with session.upload_progress sit in the PHP core, so only updating the interpreter fixes them. Versions from 5.4.0 onward are affected; besides supported branches 8.2–8.5, backports were released for 7.4, 8.0 and 8.1. Sansec estimated mass exploitation could begin within 15 minutes of the patch release. Kaspersky lists interim mitigations and detection rules for EDR, KATA, SIEM and MDR.",
    "key_findings": [
      "Two PHP core vulnerabilities rated CVSS 9.2 allow unauthenticated remote code execution with the privileges of the PHP process.",
      "PHP 5, 7 and 8 (from 5.4.0) are affected; fixes were released on 21 Oct 2026, including for unsupported 7.4, 8.0 and 8.1.",
      "Details and the PHP2Shell exploit leaked before the embargo ended, forcing an emergency release.",
      "Application code cannot fix the flaw — PHP itself must be updated; until then, disabling session.upload_progress and blocking multipart requests helps.",
      "Sansec estimated mass exploitation could start within 15 minutes of the patch release."
    ],
    "stats": [
      {
        "value": "9.2",
        "label": "CVSS score of each of the two vulnerabilities"
      },
      {
        "value": "15 min",
        "label": "expected time to mass exploitation (Sansec)"
      },
      {
        "value": "9",
        "label": "popular platforms shown in the exploit demo"
      }
    ],
    "recommendations": [
      "Inventory all PHP-based systems (web servers, control panels, third-party software) and patch immediately.",
      "Until patched, disable session.upload_progress.enabled and block multipart requests on nginx/Apache, isolating PHP apps temporarily if needed.",
      "Migrate servers running unsupported versions (8.1 and earlier) to a current PHP branch.",
      "Monitor web server processes spawning shells and creating executables or scripts in application directories."
    ],
    "why_it_matters": "PHP underpins a huge number of websites and CMSs, including in Russia; an exploit leaking before the patch shrinks the response window to minutes.",
    "source_note": "Summary based on the primary source — Kaspersky's Securelist post of 21 Oct 2026 (updated 22–23 Oct 2026). The authenticity of the leaked exploit demo had not been independently verified at publication time."
  }
});
