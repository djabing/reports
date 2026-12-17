RDB.add({
  "id": "2026-12-groupib-operation-fake-badge",
  "vendor": "groupib",
  "title": "Operation Fake Badge: From GitHub-Hosted Lures to Remote Access Infrastructure",
  "title_ru": "Group-IB: Operation Fake Badge — приманки «от полиции» на GitHub и удалённый доступ через SimpleHelp",
  "url": "https://www.group-ib.com/blog/operation-fake-badge/",
  "pdf_url": "",
  "published": "2026-12-16",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "phishing",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "фишинг",
    "удалённый доступ",
    "RMM",
    "GitHub"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Израиль",
    "США"
  ],
  "actors": [],
  "malware": [
    "SimpleHelp",
    "AsyncRAT"
  ],
  "cves": [],
  "ttps": [
    "T1583.001",
    "T1583.006",
    "T1608.002",
    "T1608.005",
    "T1566.002",
    "T1204.001",
    "T1204.002",
    "T1036.005",
    "T1036.007",
    "T1071.001",
    "T1219.002",
    "T1571"
  ],
  "tldr": "Group-IB описала кампанию, в которой фишинговые ссылки ведут на страницы GitHub с имитацией порталов загрузки документов «израильской полиции» и американской Social Security; после арифметической капчи жертва скачивает преднастроенный клиент SimpleHelp, дающий операторам интерактивный доступ.",
  "summary": "Приманки на иврите (счета, «полицейские» файлы вроде POLICE-45202.exe) и англоязычные выписки Social Security размещались на GitHub Pages и в репозиториях, а также на pixeldrain и MediaFire, ссылки маскировались сокращателями TinyURL и Bitly. Для хостинга использовались более 80 одноразовых аккаунтов GitHub; один и тот же образец встречался под 35+ именами в 27 аккаунтах и был замечен в 11 странах, в основном в Израиле. После запуска SimpleHelp подключается к серверу операторов на нестандартном порту. Group-IB считает кампанию продолжением активности 2025 года с AsyncRAT и троянизированными установщиками ScreenConnect против организаций США, но не связывает её с известной группой.",
  "key_findings": [
    "Легитимное средство удалённой поддержки используется вместо собственного RAT, что затрудняет детектирование.",
    "GitHub и файлообменники служат одноразовой инфраструктурой доставки, которую легко ротировать.",
    "Тематика полиции, госорганов и соцстрахования рассчитана на срочную реакцию жертвы.",
    "Инфраструктура и приманки пересекаются с кампанией AsyncRAT 2025 года."
  ],
  "stats": [
    {
      "value": ">80",
      "label": "одноразовых аккаунтов GitHub с файлами SimpleHelp"
    },
    {
      "value": "35+",
      "label": "имён файлов у одного образца в 27 аккаунтах"
    },
    {
      "value": "11",
      "label": "стран, где замечен повторно используемый образец"
    }
  ],
  "recommendations": [
    "Разрешать только утверждённые средства удалённого доступа и оповещать о запуске остальных.",
    "Контролировать загрузку исполняемых файлов с github.com и raw.githubusercontent.com, особенно с двойными расширениями.",
    "Проверять или блокировать короткие ссылки, ведущие на исполняемые файлы, и исходящий трафик SimpleHelp к неутверждённым серверам.",
    "Проверять неожиданные сообщения от полиции и госорганов по официальным каналам."
  ],
  "why_it_matters": "Злоупотребление легитимными RMM-инструментами и доверенными платформами вроде GitHub остаётся дешёвым способом получить доступ, который не ловится сигнатурами ВПО.",
  "source_note": "Блог Group-IB (Faraz Ali, Islam Abdellattif) от 16.12.2026; атрибуция — аналитическая, без привязки к известной группе.",
  "en": {
    "tldr": "Group-IB describes a campaign in which phishing links lead to GitHub pages imitating Israel Police and US Social Security document portals; after an arithmetic CAPTCHA the victim downloads a preconfigured SimpleHelp client that gives operators interactive access.",
    "summary": "Hebrew-language lures (invoices, police-themed files such as POLICE-45202.exe) and English Social Security statements were hosted on GitHub Pages and repositories as well as pixeldrain and MediaFire, with links hidden behind TinyURL and Bitly. More than 80 disposable GitHub accounts were used; one sample appeared under 35+ filenames across 27 accounts and was seen in 11 countries, mostly Israel. Once run, SimpleHelp connects to the operators' server on a non-standard port. Group-IB views the campaign as a continuation of 2025 activity using AsyncRAT and trojanised ScreenConnect installers against US organisations, but does not link it to a known group.",
    "key_findings": [
      "A legitimate remote support tool replaces a custom RAT, making detection harder.",
      "GitHub and file-sharing services act as disposable, easily rotated delivery infrastructure.",
      "Police, government and social security themes are designed to trigger urgent reactions.",
      "Infrastructure and lures overlap with a 2025 AsyncRAT campaign."
    ],
    "stats": [
      {
        "value": ">80",
        "label": "disposable GitHub accounts hosting SimpleHelp files"
      },
      {
        "value": "35+",
        "label": "filenames for one sample across 27 accounts"
      },
      {
        "value": "11",
        "label": "countries where the reused sample was seen"
      }
    ],
    "recommendations": [
      "Allow only approved remote access tools and alert on others.",
      "Monitor executable downloads from github.com and raw.githubusercontent.com, especially double extensions.",
      "Inspect or block short links leading to executables and SimpleHelp traffic to unapproved servers.",
      "Verify unexpected messages from police and government bodies through official channels."
    ],
    "why_it_matters": "Abuse of legitimate RMM tools and trusted platforms such as GitHub remains a cheap way to gain access that malware signatures do not catch.",
    "source_note": "Group-IB blog by Faraz Ali and Islam Abdellattif, 16 Dec 2026; attribution is analytical and not tied to a known group."
  }
});
