<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/night.svg">
  <img src="./assets/day.svg" width="100%" alt="Pixel art of the Noida metro crossing a river">
</picture>

## Hey, I’m Ramit.

I’m a full-stack engineer in Noida. At [Weya AI](https://www.weya.ai/), I work with clients on voice and video agents. Outside work, I maintain [Janus](https://github.com/RamitVishwakarma/Janus) and have shipped projects for three freelance clients.

[Portfolio](https://ramitvishwakarma.in/) · [LinkedIn](https://www.linkedin.com/in/vishwakarmaramit/) · [Email](mailto:vishwakarmaramit@gmail.com) · [Writing](#writing)

### What I’ve built at Weya AI

**[Dharavi Didi](https://www.weya.ai/blog/adani-dharavi-didi)** · Dharavi residents can ask about housing eligibility and redevelopment in Hindi, Marathi or English. I built the LiveKit video app behind the assistant. In its first two months, it handled **14,115 video sessions** and **20,731 minutes** of conversation.

- **Role-based access control (RBAC)** · I built six roles, custom permissions and an access request flow. Clients can let auditors review calls while reserving campaign launches for managers.
- **Romi** · I’m building the editing experience for our AI assistant. It shows exactly what it changed in an agent’s instructions. You can undo its edits without losing what you typed afterward.
- **Call review** · I split the speakers into two tracks and made audio play before the waveform finished loading. On a 31-minute call, reviewers could press play after **2.5 seconds**, down from **16 seconds**.

<details>
<summary>More production work across voice, analytics and data exports</summary>

- Clients needed to know which phone numbers were active. I synced number status with the provider and added controls to pause, restore or release a number.
- I built a conversation editor in React Flow, a browser test call and a chart that shows where callers drop out.
- I moved large exports into a Go service that streams rows from Postgres. On a 301,000-row export, compression cut the transfer size by a factor of 4.8.

</details>

### Selected work outside Weya

<p>
  <a href="https://janus.ramitvishwakarma.in/"><img width="32%" src="./assets/janus.webp" alt="Janus for macOS"></a>
  <a href="https://www.twincrown.co/#plans"><img width="32%" src="./assets/twin-crown.webp" alt="Explore a furnished Twin Crown apartment"></a>
  <a href="https://github.com/RamitVishwakarma/RecruitmentPlatformV2Frontend"><img width="32%" src="./assets/recruitment-platform-v2.webp" alt="GDG recruitment platform"></a>
</p>

**[Janus](https://github.com/RamitVishwakarma/Janus)** · I got tired of signing in every time I switched Claude Code or Codex accounts. Now I can switch from the Mac menu bar and see how much usage each account has left.

[![Janus release](https://img.shields.io/github/v/release/RamitVishwakarma/Janus?label=release&color=227759)](https://github.com/RamitVishwakarma/Janus/releases/latest)
[![Janus stars](https://img.shields.io/github/stars/RamitVishwakarma/Janus?style=flat&color=3668af&label=stars)](https://github.com/RamitVishwakarma/Janus)
[See it in action ↗](https://janus.ramitvishwakarma.in/)

**[Twin Crown](https://www.twincrown.co/#plans)** · I turned 11 apartment layouts into interactive Three.js models. Pick a room to fly the camera there, or switch to a floor plan rendered from the same model.

<details>
<summary>Two more client projects</summary>

- **[Course21](https://github.com/RamitVishwakarma/Course21-Admin-Panel)** · Course creators can drag lessons between modules, upload video and preview playback in the same admin panel.
- **[IndustrialAI](https://github.com/RamitVishwakarma/IndustrialAI-Landing)** · I turned the client’s designs into a responsive Next.js site in three days, ahead of a one-week deadline.

</details>

**[GDG recruitment](https://github.com/RamitVishwakarma/RecruitmentPlatformV2Frontend)** · About 500 students applied through the platform I built as Web Lead. I paired a Monaco editor with a [self-hosted Judge0 service](https://github.com/RamitVishwakarma/RecruitmentPlatformV2) to grade coding submissions.

**[Zealicon](https://zealicon-frontend.vercel.app/)** · I built ticketing, Razorpay checkout and digital passes for our college festival. Nearly 5,000 people visited the site in its busiest week.

### Writing

<details>
<summary><strong>Six hours to launch and a broken migration history</strong></summary>

The GDG quiz opened at midnight. Six hours earlier, Postgres still couldn’t run our migrations. One of our 32 migrations had dropped a column that the schema still indexed.

We had an empty database, so I could replace the migration history with one baseline. I later added a migration service to Docker Compose that waits for Postgres to pass its health check before applying changes.

<!-- post:recruitment-platform-v2 -->
</details>

<details>
<summary><strong>How I keep 11 floor plans in sync with their 3D models</strong></summary>

I use a second camera angle. A Puppeteer script opens each furnished apartment in headless Chrome, looks straight down and saves a 3200 × 2000 WebP. When a wall moves, I rerun the script.

<!-- post:twin-crown-floor-plans -->
</details>

<details>
<summary><strong>What happens to a review comment when an AI rewrites the paragraph?</strong></summary>

In [docU](https://docu.ramitvishwakarma.in/), I attach a ProseMirror mark to the words under review. If an edit drops the mark, I search for the original quote and use the surrounding text to find the right match. If the passage is gone, the comment stays in the margin with its original quote.

<!-- post:docu-anchored-comments -->
</details>

### Tools I use

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=ts%2Creact%2Cnextjs%2Ctailwind%2Cthreejs%2Cnodejs%2Cgo%2Cswift%2Cpostgres%2Credis%2Cdocker%2Ckubernetes&amp;theme=dark&amp;perline=12">
  <img src="https://skillicons.dev/icons?i=ts,react,nextjs,tailwind,threejs,nodejs,go,swift,postgres,redis,docker,kubernetes&amp;theme=light&amp;perline=12" alt="TypeScript, React, Next.js, Tailwind, Three.js, Node.js, Go, Swift, PostgreSQL, Redis, Docker and Kubernetes">
</picture>

### On GitHub

<sub>Languages by code size in my public repositories, excluding forks</sub>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/RamitVishwakarma/RamitVishwakarma/widgets/bar-dark.svg">
  <img width="100%" src="https://raw.githubusercontent.com/RamitVishwakarma/RamitVishwakarma/widgets/bar-light.svg" alt="Language breakdown by bytes in my public repositories">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/RamitVishwakarma/RamitVishwakarma/widgets/snake-dark.svg">
  <img width="100%" src="https://raw.githubusercontent.com/RamitVishwakarma/RamitVishwakarma/widgets/snake-light.svg" alt="A snake eating the last year of GitHub contributions">
</picture>

![Profile views](https://komarev.com/ghpvc/?username=RamitVishwakarma&color=5466ad&style=flat&label=Profile+views)
