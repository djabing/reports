RDB.add({
  "id": "2026-12-kaspersky-pickle-hugging-face",
  "vendor": "kaspersky-securelist",
  "title": "Pickle attacks: how threat actors use AI models and PyInstaller for stealthy code execution",
  "title_ru": "Атаки через pickle: вредоносные ИИ-модели на Hugging Face и PyInstaller-приложения для скрытого выполнения кода",
  "url": "https://securelist.com/python-pickle-exploitation/122317/",
  "pdf_url": "",
  "published": "2026-12-16",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "цепочка поставок ИИ",
    "вредоносные модели",
    "Hugging Face",
    "десериализация",
    "Python",
    "PyInstaller",
    "обратный шелл",
    "криптомайнеры"
  ],
  "sectors": [
    "ИТ и разработка"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "PoeLLM",
    "Trojan.Python.Agent.gen"
  ],
  "cves": [],
  "ttps": [
    "T1608.001",
    "T1204.002",
    "T1059.006",
    "T1059.004",
    "T1059.001",
    "T1027",
    "T1140",
    "T1105",
    "T1055",
    "T1571",
    "T1496"
  ],
  "tldr": "Kaspersky нашла на Hugging Face ИИ-модель пользователя star23, файл data.pkl которой при загрузке открывает обратный шелл к серверу атакующих, а также вредоносные pickle-файлы внутри PyInstaller-приложений и отдельные pickle-дропперы. С января по ноябрь 2026 года решения компании зафиксировали 7587 срабатываний на вредоносные pickle-файлы.",
  "summary": "Формат сериализации Python pickle по своей природе выполняет код при загрузке, и злоумышленники продолжают этим пользоваться. Securelist описывает три сценария. Первый — крошечная модель (менее 10 000 параметров, вероятно случайные данные) на Hugging Face: архив star23-baller13.tar.gz содержит data.pkl, который через builtins.exec запускает обратный шелл (на Unix — os.dup2 и pty.spawn, на Windows — subprocess и powershell.exe); другие загрузки этого автора тоже заражены. Второй — PyInstaller-сборки, где в скомпилированном модуле спрятан pickle в Base64: он внедряет шеллкод в текущий процесс, а другие варианты скачивают AES-зашифрованный шеллкод с внешних серверов. Третий — pickle-дропперы: одни через os.system скачивают и запускают shell-скрипт, итогом которого становится криптомайнер семейства PoeLLM (угроза только для Linux), другие через exec/eval загружают Python-код второго этапа или исполняемые файлы с pipedream.net, pythonanywhere.com и Pastebin. Помесячная статистика показывает пики в феврале (1361 срабатывание), июле (1059), августе (1747) и ноябре (1026). Атрибуции к конкретной группировке нет.",
  "key_findings": [
    "Вредоносная модель на Hugging Face (пользователь star23) открывает обратный шелл сразу при загрузке файла data.pkl — достаточно просто загрузить модель.",
    "Pickle прячут внутри PyInstaller-приложений: при запуске программы внедряется шеллкод или скачивается зашифрованная полезная нагрузка.",
    "Pickle-дропперы для Linux доставляют криптомайнер семейства PoeLLM, другие варианты загружают Python-код второго этапа или исполняемые файлы с легитимных сервисов (pipedream.net, pythonanywhere.com, Pastebin).",
    "За январь–ноябрь 2026 года — 7587 срабатываний на устройствах пользователей ; сумма месячных чисел уникальных файлов — 2077 (без дедупликации между месяцами); максимум пришёлся на август (1747 срабатываний, 599 файлов).",
    "Крупные поставщики LLM переходят на JSON и safetensors, но pickle по-прежнему остаётся частью арсенала атакующих."
  ],
  "stats": [
    {
      "value": "7587",
      "label": "срабатываний на вредоносные pickle-файлы, январь–ноябрь 2026"
    },
    {
      "value": "2077",
      "label": "сумма месячных чисел уникальных файлов; межмесячные повторы не исключены"
    },
    {
      "value": "1747",
      "label": "срабатываний в августе 2026 — пиковый месяц"
    },
    {
      "value": "<10 000",
      "label": "параметров в вредоносной модели star23-baller13"
    }
  ],
  "recommendations": [
    "Проверять издателя и сканировать любые pickle-файлы и модели из сторонних источников до загрузки; при невозможности проверки — не открывать.",
    "Выбирать версии моделей в формате safetensors, а для недоверенных данных не использовать pickle вовсе.",
    "Скачивать приложения только у проверенных издателей и контролировать запуск PyInstaller-сборок в инфраструктуре разработки и ML.",
    "Блокировать и отслеживать опубликованные индикаторы компрометации (IP-адреса, порты, URL)."
  ],
  "why_it_matters": "Публичные хабы моделей становятся каналом доставки ВПО: ML-инженеры и разработчики загружают модели как данные, хотя pickle — это исполняемый код. Для компаний, внедряющих ИИ, это аргумент включить проверку моделей в контроль цепочки поставок.",
  "source_note": "Статья Securelist (автор Илья Мартынов) от 16.12.2026 и пресс-релиз Kaspersky от того же дня; число уникальных файлов (2077) получено суммированием помесячной таблицы статьи, итог в источнике не приводится; один файл мог учитываться в нескольких месяцах, дедуплицированный итог неизвестен. Телеметрия одного вендора; срабатывание не равно успешному заражению.",
  "en": {
    "tldr": "Kaspersky found an AI model on Hugging Face uploaded by user star23 whose data.pkl file opens a reverse shell to the attacker's server on load, as well as malicious pickle files inside PyInstaller applications and standalone pickle droppers. From January to November 2026 its products recorded 7,587 detections of malicious pickle files.",
    "summary": "Python's pickle serialisation format executes code by design when loaded, and attackers keep exploiting this. Securelist describes three scenarios. First, a tiny model (fewer than 10,000 parameters, likely random data) on Hugging Face: the star23-baller13.tar.gz archive contains a data.pkl that uses builtins.exec to launch a reverse shell (os.dup2 and pty.spawn on Unix, subprocess and powershell.exe on Windows); the author's other uploads are infected too. Second, PyInstaller builds that hide a Base64-encoded pickle in a compiled module: it injects shellcode into the current process, while other variants download AES-encrypted shellcode from external servers. Third, pickle droppers: some use os.system to download and run a shell script ending in a PoeLLM-family cryptominer (Linux only), others use exec/eval to load second-stage Python code or executables from pipedream.net, pythonanywhere.com and Pastebin. Monthly statistics show peaks in February (1,361 detections), July (1,059), August (1,747) and November (1,026). No specific threat actor is attributed.",
    "key_findings": [
      "A malicious Hugging Face model (user star23) opens a reverse shell as soon as its data.pkl file is loaded: simply loading the model is enough.",
      "Pickle payloads are hidden inside PyInstaller applications: launching the program injects shellcode or downloads an encrypted payload.",
      "Linux pickle droppers deliver a PoeLLM-family cryptominer, while other variants fetch second-stage Python code or executables from legitimate services (pipedream.net, pythonanywhere.com, Pastebin).",
      "January to November 2026: 7,587 detections on user devices ; monthly unique-file counts sum to 2,077 (not deduplicated across months); the peak was August (1,747 detections, 599 files).",
      "Major LLM providers are moving to JSON and safetensors, yet pickle remains part of the attacker toolkit."
    ],
    "stats": [
      {
        "value": "7,587",
        "label": "detections of malicious pickle files, Jan-Nov 2026"
      },
      {
        "value": "2,077",
        "label": "sum of monthly unique-file counts; cross-month duplicates not excluded"
      },
      {
        "value": "1,747",
        "label": "detections in August 2026, the peak month"
      },
      {
        "value": "<10,000",
        "label": "parameters in the malicious star23-baller13 model"
      }
    ],
    "recommendations": [
      "Verify the publisher and scan any third-party pickle files and models before loading them; if the source cannot be verified, do not open them.",
      "Prefer safetensors versions of models and never use pickle for untrusted data.",
      "Download applications only from trusted publishers and control execution of PyInstaller builds in development and ML environments.",
      "Block and monitor the published indicators of compromise (IP addresses, ports, URLs)."
    ],
    "why_it_matters": "Public model hubs are becoming a malware delivery channel: ML engineers and developers load models as data even though pickle is executable code. For organisations adopting AI, this is a case for adding model scanning to supply chain controls.",
    "source_note": "Securelist article by Ilya Martynov, 16 Dec 2026, and the Kaspersky press release of the same day; the unique-file count (2,077) is the sum of the article's monthly table, as the source gives no total; the same file may occur in several months and the deduplicated total is unknown. Single-vendor telemetry; a detection is not a successful infection."
  }
});
