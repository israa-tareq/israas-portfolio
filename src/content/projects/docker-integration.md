---

title: Multi-App Docker Integration
summary: Several apps connected with Docker Compose, talking through one shared Redis instance.
tags: [Docker, Docker Compose, Redis]
image: /projects/docker.png
imageAlt: 'Screenshot of App 2, a system dashboard showing total visits and messages and "Status: Connected to Redis"'
order: 1
ar: { title: "تكامل تطبيقات متعددة باستخدام Docker", summary: "عدة تطبيقات مترابطة عبر Docker Compose، تتواصل من خلال نسخة Redis مشتركة واحدة.", imageAlt: "لقطة شاشة للتطبيق الثاني: لوحة تحكم تعرض إجمالي الزيارات والرسائل وحالة الاتصال بـRedis" }
repo: https://github.com/israa-tareq
---

## What it is

A project connecting several applications together using Docker Compose, with a shared Redis instance for communication between them.

## What I built

- A `docker-compose.yml` that starts every app and the shared Redis service with one command.
- The wiring that lets the apps pass messages to each other through Redis.
- _(Israa: add one line about the hardest bug you hit and how you fixed it.)_
