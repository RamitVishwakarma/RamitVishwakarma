<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/night.svg">
  <img src="./assets/day.svg" width="100%" alt="Ramit Vishwakarma · Full-stack engineer in Delhi NCR, India">
</picture>

[Portfolio](https://ramitvishwakarma.in/)　·　[LinkedIn](https://www.linkedin.com/in/vishwakarmaramit/)　·　[Email](mailto:vishwakarmaramit@gmail.com)　·　[Notes](#engineering-notes)

### Experience

#### [Weya AI](https://www.weya.ai/) · Intern → Full-stack developer

I turn client requests into features for **AI voice and video agents**. I built a visual call editor, controls for who can launch campaigns and a Go service that streams reports from PostgreSQL.

I built the **video platform behind Dharavi Didi** for Weya’s client Adani Navbharat. Residents can ask about housing eligibility, paperwork and moving dates.

<a href="https://www.weya.ai/blog/adani-dharavi-didi"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/didi-dark.svg">
  <img width="100%" src="./assets/didi.svg" alt="At Weya AI, I built the video platform behind Dharavi Didi for Adani Navbharat Developers. Residents can ask housing questions in Hindi, Marathi and English. The platform handled 22,498 video sessions, with 29 concurrent sessions at peak.">
</picture></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/deck-dark.svg">
  <img width="100%" src="./assets/deck.svg" alt="I cut the wait to play a 31-minute call recording from 16 seconds to 2.5 seconds by streaming the audio while the waveform loaded.">
</picture>

<details>
<summary>Call design, access and performance</summary>

- **Call design** · Teams can draw a conversation as a flowchart and test the agent in their browser before calling customers.
- **Editing with AI** · I built **Romi**, an assistant that edits a voice agent’s instructions. You can see what Romi changed and undo its edits without losing yours.
- **Campaign permissions** · I built role-based access control (RBAC) with six roles, custom permissions and access requests. A client can let auditors review calls while reserving campaign launches for managers.
- **Call analytics** · I built Call Journey across the dashboard, API and database. Teams define the stages of a call and see how many callers reach each stage.
- **[Dharavi Didi](https://www.weya.ai/blog/adani-dharavi-didi)** · I built the video platform and campaign reports for Weya’s client Adani Navbharat Developers. Residents can ask whether they qualify for housing, which documents they need and when they can move.
- **Call playback** · I made the browser stream audio while it drew each speaker’s waveform. Reviewers could start listening 13.5 seconds sooner on a 31-minute recording.
- **Dashboard performance** · I compared database queries across 24 customer organizations and found one that recalculated totals we had already stored.
- **Large exports** · I built a Go service that streams rows from PostgreSQL. Compression cut a 301,000-row download to about a fifth of its original size.

</details>

#### [TEEM (now SalesRaga)](https://salesraga.ai/) · Frontend intern

I built the **sales pipeline, contact forms and calendar**. Brokers can review a buyer’s notes, drag a deal to the next stage and book a site visit.

<a href="https://salesraga.ai/industries/real-estate/lead-management"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/salesraga-dark.svg">
  <img width="100%" src="./assets/salesraga.svg" alt="TEEM (now SalesRaga), a real estate CRM. A broker follows up on a buyer’s enquiry and schedules a site visit for Saturday at 11 AM.">
</picture></a>

<details>
<summary>Deal tracking, follow-ups and sales reports</summary>

- **Customer records** · I built company and contact forms for addresses, tags and multiple email addresses, with checks for invalid Indian phone numbers.
- **Deal tracking** · Sales teams can filter the pipeline, drag deals between stages and restore a deal they deleted by mistake.
- **Pricing** · I built the product picker and pricing form. The total updates as the rep changes the unit price, quantity or discount.
- **Follow-ups** · I built day, week and month calendar views. Moving a task to another time slot reschedules it.
- **Product catalogue** · I added custom fields so each team can record the product details it needs.
- **Sales dashboard** · I built the deals dashboard and reusable tables where teams can filter records, choose visible columns and page through results.

</details>

#### KonnectYari · Frontend engineering intern

I added Microsoft Azure labs to **cloudX**, a training platform that already supported AWS. I built the account controls, class scheduling and screens where learners find and repeat exercises.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/cloudx-dark.svg">
  <img width="100%" src="./assets/cloudx.svg" alt="In KonnectYari’s cloudX, a trainer selects a lab template, invites the class and schedules practice. The illustration shows three learners working through the same exercise.">
</picture>

<details>
<summary>User access, lab setup and practice</summary>

- **Organizations** · I built the invitation and role management screens so administrators can control access separately for each customer.
- **Lab templates** · I built forms for creating and editing reusable environments on AWS, Azure and VMware vCenter.
- **Lab catalogues** · Trainers can select templates, review the catalogue and change which labs an organization can access.
- **Class scheduling** · I built the setup screens where trainers choose a lab, add learners by email or upload a class list as a CSV file, then schedule a single session or a recurring one.
- **Practice** · Learners can browse labs by category, open the exercise guide and repeat a lab for another attempt.

</details>

#### Outlier · Frontend development for AI training

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/outlier-dark.svg">
  <img width="100%" src="./assets/outlier.svg" alt="Outlier · I built several complete web interfaces as training examples for AI models.">
</picture>

### Selected projects

I built **Janus**, a Mac menu bar app for switching Claude Code and Codex accounts, and a **3D apartment viewer** for my client Twin Crown.

<p>
  <a href="https://github.com/RamitVishwakarma/Janus"><img width="49%" src="./assets/janus.svg" alt="Janus · Switch Claude Code and Codex accounts from the macOS menu bar"></a>
  <a href="https://www.twincrown.co/#plans"><img width="49%" src="./assets/twin.svg" alt="Twin Crown · Explore 11 floor plans in 3D and fly into a room"></a>
</p>

[![Janus release](https://img.shields.io/github/v/release/RamitVishwakarma/Janus?label=Janus&color=227759)](https://github.com/RamitVishwakarma/Janus/releases/latest)
[![Janus stars](https://img.shields.io/github/stars/RamitVishwakarma/Janus?style=flat&color=3668af&label=stars)](https://github.com/RamitVishwakarma/Janus)
[Janus demo](https://janus.ramitvishwakarma.in/)

Twin Crown is one of my **three freelance clients**. I also built a course editor for [Course21](https://github.com/RamitVishwakarma/Course21-Admin-Panel) and a landing page for [IndustrialAI](https://github.com/RamitVishwakarma/IndustrialAI-Landing).

<details>
<summary>Freelance work and campus projects</summary>

- **[Twin Crown](https://www.twincrown.co/#plans)** · I generated the 2D floor plans from the same Three.js models that buyers explore in 3D.
- **[Course21](https://github.com/RamitVishwakarma/Course21-Admin-Panel)** · Course creators can rearrange lessons, upload videos and preview them in one place.
- **[IndustrialAI](https://github.com/RamitVishwakarma/IndustrialAI-Landing)** · I turned the client’s designs into a responsive site in three days.
- **[GDG recruitment](https://github.com/RamitVishwakarma/RecruitmentPlatformV2Frontend)** · About 500 students applied through the platform I built. Students wrote code in the browser and got test results from a server I hosted.
- **[Zealicon](https://zealicon-frontend.vercel.app/)** · I built ticketing and digital passes for our college festival. The site drew nearly 5,000 visitors in its busiest week.

</details>

### Tech stack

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

### Engineering notes

<details>
<summary><strong>Six hours to launch and a broken migration history</strong></summary>

The Google Developer Groups recruitment quiz opened at midnight. Six hours earlier, Postgres still couldn’t run our migrations. One of our 32 migrations had dropped a column that the schema still indexed.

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

In [docU](https://docu.ramitvishwakarma.in/), a collaborative document editor, I attach a ProseMirror mark to the words under review. If an edit drops the mark, I search for the original quote and use the surrounding text to find the right match. If the passage is gone, the comment stays in the margin with its original quote.

<!-- post:docu-anchored-comments -->
</details>
