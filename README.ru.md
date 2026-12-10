<p align="center"><img src="https://raw.githubusercontent.com/object-digital-passport/design-kit/a72e506b0c89c1cbc6474db59439c172b122c91d/brand/odp-mark-black.png" width="160" alt="Знак ODP"></p>

# ODP skill

[🇬🇧 English](https://github.com/object-digital-passport/odp-skill/blob/main/README.md) · **🇷🇺 Русский**

[Установка](https://github.com/object-digital-passport/odp-skill/blob/main/README.ru.md#установка) · [Файл навыка](https://github.com/object-digital-passport/odp-skill/blob/main/skills/odp-skill/SKILL.md) · [Обзор ODP](https://github.com/object-digital-passport)

Навык даёт ИИ-агенту карту [спецификации Object Digital Passport](https://github.com/object-digital-passport/specifications): какой текст нормативный, какое поколение применимо, где лежит каждое правило и как на него сослаться. Чтобы начать, скопируйте `skills/odp-skill/` в папку навыков вашего агента.

Этот репозиторий не является спецификацией и не является сервисом ODP. Навык — только навигация, он не копирует текст спецификации. Источник истины — английский [SPEC.md](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md) в ветке `main` репозитория specifications; если навык расходится с ним, права спецификация.

## Чем помогает навык

| Вопрос | Куда ведёт навык |
| --- | --- |
| Этот текст нормативный? | Порядок авторитета и метки утверждений |
| Из какого поколения запись? | `chain/generations.json`, а не Passport ID и не байт версии |
| Где правило? | Указатель разделов SPEC.md с подсказками «читать, когда» |
| Как сослаться и проверить? | Форма ссылки и чек-лист проверки |

## Установка

Скопируйте `skills/odp-skill/` в `.claude/skills/` (проект) или `~/.claude/skills/` (пользователь), либо используйте любой установщик Agent Skills, принимающий репозиторий GitHub. Навык следует формату [Agent Skills](https://agentskills.io): `SKILL.md` и `references/`, которые загружаются по необходимости.

## Как обновлять

```bash
git clone --depth 1 https://github.com/object-digital-passport/specifications /tmp/specifications
node skills/odp-skill/scripts/check-links.mjs /tmp/specifications
```

Скрипт проверяет, что перечисленные разделы SPEC, их статусы, метки `CA-` и пути в репозитории существуют. Точность описаний он не проверяет, поэтому изменённые разделы нужно перечитать.

## Границы

- Навык — только навигация. Он не заменяет чтение спецификации и не доказывает, что какой-либо клиент реализует правило.
- Совпадение с записью реестра показывает, что данные совпадают с зарегистрированным хешем. Подлинность, право собственности и реальная личность требуют независимых доказательств.
- Сведения о поколении берутся из манифеста развёртывания и независимой проверки сети, а не из этого репозитория.
- Навык написан с помощью ИИ и не проходил независимый аудит.

## Участие и лицензия

Откройте issue или pull request с точным разделом или путём, где ошибка. Лицензия — [MIT](https://github.com/object-digital-passport/odp-skill/blob/main/LICENSE).
