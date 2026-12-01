RDB.add({
  "id": "2026-11-cisco-talos-uat-12643",
  "vendor": "cisco-talos",
  "title": "UAT-12643: Suspected North Korea-aligned actor blends blockchain resilience with targeted infostealing",
  "title_ru": "UAT-12643: предположительно связанная с КНДР группа сочетает C2 в блокчейне и целевую кражу данных",
  "url": "https://blog.talosintelligence.com/uat-12643-suspected-north-korea-aligned-actor-blends-blockchain-resilience-with-targeted-infostealing/",
  "pdf_url": "",
  "published": "2026-11-18",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "инфостилеры",
    "RAT",
    "блокчейн",
    "C2",
    "криптовалюты",
    "КНДР"
  ],
  "sectors": [
    "Криптовалюта",
    "Финансы",
    "Игры",
    "Потребители"
  ],
  "regions": [
    "Европа",
    "Глобально"
  ],
  "actors": [
    "UAT-12643"
  ],
  "malware": [
    "Overlord RAT",
    "Good Game stealer"
  ],
  "cves": [],
  "ttps": [
    "T1204.002",
    "T1218.005",
    "T1127.001",
    "T1105",
    "T1102",
    "T1547.001",
    "T1497",
    "T1115",
    "T1555.003",
    "T1567"
  ],
  "tldr": "Cisco Talos нашёл открытый сервер группы UAT-12643 с Go-трояном Overlord RAT, Python-стилером Good Game и криптоклиппером. Overlord хранит зашифрованные адреса C2 в мемо транзакций Solana, что позволяет менять C2 без обновления импланта. Связь с КНДР Talos оценивает с низкой уверенностью.",
  "summary": "Ошибка в операционной безопасности — открытая директория на 41[.]216[.]188[.]11 — показала весь набор инструментов финансово мотивированной группы UAT-12643. Первичный доступ — LNK-файлы (через MpCmdRun.exe -DownloadFile или certutil -urlcache с маскировкой под PDF), HTA-дроппер через mshta и MSBuild с inline C#; способ доставки не установлен. Overlord RAT (35 команд) требует прав администратора, помечает себя критическим процессом (принудительное завершение вызывает BSoD CRITICAL_PROCESS_DIED) и закрепляется в том числе в пути WinRE OEM, переживая «Сброс ПК»; адрес C2 он берёт из мемо транзакций кошелька в Solana. Стилер Good Game (публичный инструмент, не авторства группы) собирает данные 23 браузеров, токены Discord, cookie Roblox, сессии 21 криптокошелька, 4 игровых лаунчеров и Telegram, а также файлы по ключевым словам на английском, французском, испанском и португальском и выгружает их на gofile[.]io с уведомлением через Discord-вебхук. Приманки — финансовая отчётность, поддельный установщик Viber и конфигурации софтфона MicroSIP, что указывает на интерес к бухгалтерам, колл-центрам, держателям криптовалюты и геймерам.",
  "key_findings": [
    "Overlord RAT получает зашифрованный адрес C2 из мемо транзакций Solana: оператор меняет C2, не трогая заражённые машины; приём ранее связывали с Lazarus.",
    "Имплант закрепляется в разделе восстановления WinRE с изменённым ResetConfig.xml и переживает сброс Windows.",
    "Стилер Good Game собирает данные 23 браузеров, 21 криптокошелька, 4 игровых лаунчеров, Discord, Roblox и Telegram, а также делает снимок с веб-камеры.",
    "Для запуска используются LOLBin-цепочки: MpCmdRun, certutil, mshta и MSBuild.",
    "Связь UAT-12643 с КНДР оценена с низкой уверенностью; Overlord и C2 через Solana используют и другие акторы."
  ],
  "stats": [
    {
      "value": "35",
      "label": "команд в Overlord RAT"
    },
    {
      "value": "21",
      "label": "криптокошелёк в списке кражи Good Game"
    },
    {
      "value": "23",
      "label": "браузера на Chromium и Firefox"
    },
    {
      "value": "13",
      "label": "сигнатур ClamAV от Talos"
    }
  ],
  "recommendations": [
    "Отслеживать LNK, вызывающие MpCmdRun.exe -DownloadFile или certutil -urlcache, а также сетевую активность mshta и MSBuild.",
    "Оповещать о запросах к RPC-узлам Solana от процессов, не связанных с блокчейном, и о трафике на gofile[.]io и Discord-вебхуки.",
    "Контролировать изменения ResetConfig.xml и каталога Recovery\\OEM, а также ключей автозапуска с подозрительными именами.",
    "Ограничить права администратора и использование SeDebugPrivilege; применить сигнатуры ClamAV/Snort и IoC Talos."
  ],
  "why_it_matters": "Блокчейн как «пуленепробиваемый» тайник для C2 и закрепление в разделе восстановления усложняют и блокировку инфраструктуры, и очистку хоста.",
  "source_note": "Выжимка по публикации Cisco Talos от 18.11.2026 (автор Chetan Raghuprasad); IoC опубликованы в GitHub Talos. В статье нет сопоставления с ATT&CK и формальных рекомендаций — техники и меры сформулированы по описанию.",
  "en": {
    "tldr": "Cisco Talos found an exposed server of the UAT-12643 group hosting the Go-based Overlord RAT, the Python Good Game stealer and a crypto clipper. Overlord stores encrypted C2 addresses in Solana transaction memos, letting the operator change C2 without redeploying implants. Talos assesses a North Korea link with low confidence.",
    "summary": "An operational security failure, an open directory on 41[.]216[.]188[.]11, exposed the full toolset of the financially motivated group UAT-12643. Initial access uses LNK files (MpCmdRun.exe -DownloadFile or certutil -urlcache with PDF disguises), an HTA dropper run by mshta and MSBuild with inline C#; the delivery method was not observed. Overlord RAT (35 commands) needs admin rights, marks itself as a critical process (forced termination causes a CRITICAL_PROCESS_DIED BSoD) and persists, among other places, in the WinRE OEM path so it survives Reset this PC; it resolves C2 from memos on a Solana wallet. The Good Game stealer (a public tool not written by the group) takes data from 23 browsers, Discord tokens, Roblox cookies, sessions of 21 crypto wallets, 4 game launchers and Telegram, plus files matching keywords in English, French, Spanish and Portuguese, uploading them to gofile[.]io and notifying via a Discord webhook. Lures include financial statements, a trojanised Viber installer and MicroSIP softphone configs, pointing to interest in finance staff, call centres, crypto holders and gamers.",
    "key_findings": [
      "Overlord RAT reads an encrypted C2 address from Solana transaction memos, so the operator can change C2 without touching infected machines; the technique was previously linked to Lazarus.",
      "The implant persists in the WinRE recovery partition via a modified ResetConfig.xml and survives a Windows reset.",
      "The Good Game stealer collects data from 23 browsers, 21 crypto wallets, 4 game launchers, Discord, Roblox and Telegram, and grabs a webcam frame.",
      "Execution relies on LOLBin chains: MpCmdRun, certutil, mshta and MSBuild.",
      "A North Korea link for UAT-12643 is assessed with low confidence; other actors also use Overlord and Solana-based C2."
    ],
    "stats": [
      {
        "value": "35",
        "label": "commands in Overlord RAT"
      },
      {
        "value": "21",
        "label": "crypto wallets targeted by Good Game"
      },
      {
        "value": "23",
        "label": "Chromium and Firefox browsers targeted"
      },
      {
        "value": "13",
        "label": "ClamAV signatures released by Talos"
      }
    ],
    "recommendations": [
      "Hunt for LNK files invoking MpCmdRun.exe -DownloadFile or certutil -urlcache, and for network activity by mshta and MSBuild.",
      "Alert on Solana RPC queries from non-blockchain processes and on traffic to gofile[.]io and Discord webhooks.",
      "Monitor changes to ResetConfig.xml and the Recovery\\OEM folder, and Run keys with suspicious names.",
      "Restrict admin rights and SeDebugPrivilege use; deploy the Talos ClamAV/Snort signatures and IoCs."
    ],
    "why_it_matters": "Using a blockchain as a bulletproof dead drop for C2 and persisting in the recovery partition make both infrastructure blocking and host clean-up harder.",
    "source_note": "Summary based on the Cisco Talos post of 18 Nov 2026 (author Chetan Raghuprasad); IoCs are on the Talos GitHub. The article has no ATT&CK mapping or formal recommendations, so techniques and measures were derived from the description."
  }
});
