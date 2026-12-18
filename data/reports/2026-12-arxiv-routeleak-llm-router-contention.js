RDB.add({
  "id": "2026-12-arxiv-routeleak-llm-router-contention",
  "vendor": "arxiv",
  "title": "Contention Leakage Behind Cache-Aware LLM Routers",
  "title_ru": "Маршрутизаторы LLM-кластеров выдают активность соседних клиентов: несмотря на соль кеша, три из пяти открытых роутеров позволяют по задержкам определить префикс жертвы, в SGLang — в 100% попыток",
  "url": "https://arxiv.org/abs/2612.23842",
  "pdf_url": "https://arxiv.org/pdf/2612.23842",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Mahdi Alizadeh, Mohammadali Khodabandehlou, Amirmahdi Namjoo, Mengyuan Li, Bhaskar Krishnamachari, Ramesh Govindan (University of Southern California, США)",
  "confidence": "medium-high",
  "tags": [
    "инфраструктура ИИ",
    "побочные каналы",
    "изоляция арендаторов",
    "утечки данных",
    "LLM"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Облачные сервисы"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Соль кеша в vLLM разделяет KV-блоки клиентов, но маршрутизатор кластера может по-прежнему отправлять запросы с одинаковым текстом на одну реплику, где они конкурируют за очередь и GPU. Фреймворк RouteLeak проверил пять открытых роутеров: соль снизила угадывание по попаданию в кеш почти до случайного, но три роутера, выбирающие реплику только по тексту, выдают активность жертвы через задержки. Учёт пространства имён в ключе маршрутизации снизил идентификацию префикса жертвы со 100% до 12% при 10% случайного угадывания.",
  "summary": "Авторы разделяют три вопроса: передаёт ли роутер соль кеша движку, как он размещает запросы на реплики и есть ли утечка по задержкам. Тестировались sglang-router, vllm-router, SMG, шлюз AIBrix и Ray Serve поверх движков vLLM 0.11.0 с Qwen2.5-1.5B-Instruct на двух GPU L40S. С разными солями идентификация по попаданию в кеш упала до 3–13% (8% случайного угадывания). Однако на роутерах, привязывающих маршрутизацию к тексту запроса, «общий» зонд замедлялся при активности жертвы: на SGLang медианная задержка росла на 92 мс, на AIBrix — на 92 мс, на Ray Serve — на 58 мс. Среди 10 кандидатов самый медленный зонд указывал на префикс жертвы во всех испытаниях SGLang (100%) и в 45% на Ray Serve; на реальных ролевых промптах — 81% на SGLang, 40% на Ray Serve и 32% на AIBrix. Фиксированная соль атакующего (привязка соли к арендатору) не помогла: на SGLang идентификация осталась 100%. Роутеры vLLM и SMG, включающие соль в ключ маршрутизации, держались около уровня угадывания (11% и 4%). Модифицированный ключ с пространством имён снизил идентификацию на SGLang со 120 из 120 до 14 из 120 (12%). Тесты также нашли ошибки реализации — потерю соли в чат-запросах и отсутствие полей в ключах маршрутизации; авторы сообщили о них разработчикам AIBrix, Ray Serve, SGLang и SMG. Попутно показан скрытый канал на 60 бит без ошибок.",
  "key_findings": [
    "Соль кеша защищает KV-блоки, но не размещение: запросы разных клиентов с общим префиксом попадают на одну реплику и конкурируют за ресурсы.",
    "Три из пяти протестированных роутеров (SGLang, AIBrix, Ray Serve) выдают активность жертвы через задержку: +92/92/58 мс для зонда с общим префиксом.",
    "Идентификация префикса жертвы среди 10 кандидатов: 100% на SGLang, 45% на Ray Serve; на реальных ролевых промптах — 81%/40%/32%.",
    "Привязка фиксированной соли к арендатору не устраняет утечку на SGLang (идентификация 100%).",
    "Ключ маршрутизации с пространством имён снижает идентификацию со 100% до 12% (угадывание — 10%); найдены ошибки с потерей соли в чат-эндпойнтах."
  ],
  "stats": [
    {
      "value": "5",
      "label": "открытых LLM-роутеров протестировано"
    },
    {
      "value": "100% → 12%",
      "label": "идентификация префикса жертвы до и после исправления ключа (SGLang)"
    },
    {
      "value": "+92 мс",
      "label": "рост медианной задержки зонда при активности жертвы (SGLang)"
    },
    {
      "value": "81%",
      "label": "идентификация на реальных ролевых промптах (SGLang)"
    }
  ],
  "recommendations": [
    "Включать идентификатор арендатора или соль в ключ маршрутизации с учётом префикса, а не только в ключ KV-кеша.",
    "Проверять, что роутер действительно передаёт соль движку для всех эндпойнтов, включая чат и мультимодальные запросы.",
    "Тестировать изоляцию LLM-кластера целиком (роутер + движок), а не компоненты по отдельности; для чувствительных клиентов выделять реплики."
  ],
  "why_it_matters": "Кеш-зависимая маршрутизация — стандарт для крупных LLM-кластеров; работа показывает, что меры изоляции кеша без согласованной маршрутизации оставляют межклиентский канал утечки, и даёт конкретное исправление.",
  "source_note": "Препринт arXiv:2612.23842 (v1 от 15.12.2026); выжимка по полному тексту HTML-версии, цифры сверены с разделами результатов. Ошибки маршрутизации переданы разработчикам AIBrix, Ray Serve, SGLang и SMG.",
  "limits": "Лабораторный стенд из двух движков и одной небольшой модели; синтетические кандидаты и ограниченный набор реальных промптов, по три прогона на конфигурацию. Атака требует знать или угадывать набор возможных префиксов и сосуществовать с жертвой в одном кластере. Работа над исправлением показана только для SGLang. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "A cache salt in vLLM separates clients' KV blocks, but the cluster router may still send requests with the same text to one replica, where they contend for the queue and GPU. The RouteLeak framework tested five open-source routers: salting cut cache-hit identification to near chance, but three routers that choose replicas by text alone reveal victim activity through latency. A namespace-aware routing key reduced identification of the victim's prefix from 100% to 12%, against 10% for guessing.",
    "summary": "The authors separate three questions: does the router forward the cache salt to the engine, how does it place requests on replicas, and is there leakage through timing. They tested sglang-router, vllm-router, SMG, the AIBrix gateway and Ray Serve over vLLM 0.11.0 engines serving Qwen2.5-1.5B-Instruct on two L40S GPUs. With distinct salts, cache-hit identification fell to 3–13% (8% guessing). But on routers that key affinity on prompt text, a 'shared' probe slowed during victim activity: median latency rose by 92 ms on SGLang, 92 ms on AIBrix and 58 ms on Ray Serve. Among 10 candidates, the slowest probe pointed to the victim's prefix in every SGLang trial (100%) and in 45% on Ray Serve; with real role prompts, 81% on SGLang, 40% on Ray Serve and 32% on AIBrix. A fixed attacker salt (binding salts to tenants) did not help: on SGLang identification stayed at 100%. The vLLM router and SMG, which include the salt in the routing key, stayed near chance (11% and 4%). A modified namespace-first key cut identification on SGLang from 120 of 120 to 14 of 120 (12%). The tests also found implementation bugs, including dropped chat salts and missing fields in routing keys, reported to the AIBrix, Ray Serve, SGLang and SMG maintainers. A covert channel delivering 60 bits without error is shown as a side result.",
    "key_findings": [
      "A cache salt protects KV blocks but not placement: requests from different clients with a shared prefix land on one replica and contend for resources.",
      "Three of five tested routers (SGLang, AIBrix, Ray Serve) reveal victim activity through latency: +92/92/58 ms for the shared-prefix probe.",
      "Identification of the victim's prefix among 10 candidates: 100% on SGLang, 45% on Ray Serve; with real role prompts, 81%/40%/32%.",
      "Binding a fixed salt to the tenant does not remove the leak on SGLang (100% identification).",
      "A namespace-aware routing key cuts identification from 100% to 12% (guessing is 10%); bugs dropping the salt on chat endpoints were found."
    ],
    "stats": [
      {
        "value": "5",
        "label": "open-source LLM routers tested"
      },
      {
        "value": "100% → 12%",
        "label": "victim prefix identification before and after the key fix (SGLang)"
      },
      {
        "value": "+92 ms",
        "label": "median probe latency increase during victim activity (SGLang)"
      },
      {
        "value": "81%",
        "label": "identification with real role prompts (SGLang)"
      }
    ],
    "recommendations": [
      "Include the tenant identifier or salt in the prefix-aware routing key, not only in the KV-cache key.",
      "Verify that the router actually forwards the salt to the engine for every endpoint, including chat and multimodal requests.",
      "Test LLM cluster isolation end to end (router plus engine) rather than component by component; dedicate replicas to sensitive tenants."
    ],
    "why_it_matters": "Cache-aware routing is standard in large LLM clusters; the paper shows that cache isolation without matching routing leaves a cross-client leakage channel, and it offers a concrete fix.",
    "source_note": "arXiv preprint 2612.23842 (v1 of 15 December 2026); summarised from the full HTML text, numbers checked against the results sections. Routing bugs were reported to the AIBrix, Ray Serve, SGLang and SMG maintainers.",
    "limits": "A lab testbed with two engines and one small model; synthetic candidates and a limited set of real prompts, three runs per configuration. The attack requires knowing or guessing the set of possible prefixes and sharing a cluster with the victim. The fix is demonstrated only for SGLang. The preprint has not been peer reviewed."
  }
});
