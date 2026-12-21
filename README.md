![WordDrop and SATScholar](docs/assets/worddrop-satscholar.svg)

<div align="center">

**[WordDrop](https://worddrop.uz/)  ·  [SATScholar](https://sat.worddrop.uz/)  ·  [O‘zbekcha](README.uz.md)  ·  [Gallery](docs/screenshots/)  ·  [Quick start](#quick-start)**

</div>

# WordDrop & SATScholar

Two learning apps with instructions and feedback in Uzbek. **WordDrop** connects daily language practice with Multilevel and IELTS preparation. **SATScholar** pairs Digital SAT lessons with timed questions, a graphing calculator and a math notebook.

| Start with a question | Open the exercise |
| --- | --- |
| Where should I start learning English? | [Take the 16-question placement test](https://worddrop.uz/app.html#placement) |
| Can I explain why two pictures differ? | [Try Multilevel Speaking](https://worddrop.uz/app.html#mlsk) |
| How can I spot a wrong turn in a listening task? | [Follow the route on a map](https://worddrop.uz/app.html#mlmap) |
| Which SAT skills should I review? | [Try ten questions](https://sat.worddrop.uz/practice/?n=10&auto=1) and [review your results](https://sat.worddrop.uz/progress/) |

## Screenshots

### WordDrop / From comparison to debate

<table>
<tr>
<td width="33%" valign="top"><a href="docs/screenshots/compare.jpg"><img src="docs/screenshots/compare.jpg" alt="An indoor pool and the sea, with three comparison questions"></a><br><b>1.2 · Compare</b><br>Describe two scenes in 45 seconds. Give two short opinions.</td>
<td width="33%" valign="top"><a href="docs/screenshots/talk.jpg"><img src="docs/screenshots/talk.jpg" alt="A public speaking prompt with three related questions"></a><br><b>2 · Tell a story</b><br>Plan for one minute. Connect three questions in a two-minute answer.</td>
<td width="33%" valign="top"><a href="docs/screenshots/debate.jpg"><img src="docs/screenshots/debate.jpg" alt="Arguments for and against school uniforms"></a><br><b>3 · Make a case</b><br>Choose arguments on both sides and explain your conclusion.</td>
</tr>
</table>

The [Speaking bank](fronted/ml-sk/) starts with 80 personal questions and includes [20 picture pairs](fronted/ml-speaking/p12/v1/), [12 speaking cards](fronted/ml-speaking/p2/v1/) and 16 debate topics. Each practice set has model audio.

- **Daily study** follows 120 stages from A1 to C2. Review words at intervals, write sentences, listen and practice pronunciation. French has a separate [A1 listening collection](fronted/listening-fr/).
- **Exam practice** includes a [four-section Multilevel mock](https://worddrop.uz/app.html#ml), [speaker matching](https://worddrop.uz/app.html#mlsp), [Writing](https://worddrop.uz/app.html#mlwr) and a shorter IELTS simulation. Some attempts and detailed feedback require a signed-in account or Pro.
- **Reading and revision** bring together a [bilingual bookshelf](https://worddrop.uz/app.html#adabiyot), vocabulary booklets, Drop AI, duels and [typing practice](https://worddrop.uz/typing.html). The [Telegram bot](https://t.me/WordDropUzBot) also offers lessons and voice practice.

### SATScholar / From a diagram to a solution

[![SATScholar Chizma with a 6-by-8 right triangle and a multiple-choice question](docs/screenshots/geometry.jpg)](https://sat.worddrop.uz/draw/)

Open [Chizma](https://sat.worddrop.uz/draw/), choose **Pifagor**, then open **Masala**. The two legs measure 6 and 8. The learner can check the missing side, change the answer choices and share a new question.

| Learn | Practice | Investigate |
| --- | --- | --- |
| [40 Math lessons](https://sat.worddrop.uz/learn/) and [21 Reading and Writing lessons](https://sat.worddrop.uz/learn/?t=rw) | [Practice mode](https://sat.worddrop.uz/practice/) gives immediate feedback. [Exam mode](https://sat.worddrop.uz/practice/?mode=exam) defers feedback until the end. | [Daftar](https://sat.worddrop.uz/daftar/) combines formulas, notes and 2D/3D graphs. [Scan](https://sat.worddrop.uz/scan/) offers help with a photographed problem. |

Timed modules are available. The [full SAT mock](https://sat.worddrop.uz/mock/) is still in development. All score estimates are for practice. SATScholar is independent of College Board.

**[Browse all 16 screenshots](docs/screenshots/)  ·  [Explore SATScholar](satscholar/)  ·  [See recent changes](CHANGELOG.md)**

## Quick start

Clone once. Run each server in its own terminal from the repository root.

```bash
git clone https://github.com/yoldoshevb/worddrop.git
cd worddrop
python3 -m http.server 8000 --bind 127.0.0.1 --directory fronted
```

Open [the landing page](http://127.0.0.1:8000/) or [the app](http://127.0.0.1:8000/app.html). The directory is spelled `fronted`. The static server does not emulate Cloudflare redirects.

For SATScholar, use Node.js 22.23.4 or newer and npm 9.6.5 or newer.

```bash
cd satscholar
npm ci
npm run dev
```

Open the URL printed by Astro. The dev script rebuilds [the shared SAT core](sat-core/) and the notebook export viewer. Check `git status` after running it.

> [!IMPORTANT]
> Both clients can contact the configured hosted backend. Serving files locally does not isolate database writes, login, AI calls or uploads. Use a separate Supabase project for integration tests. See [architecture and configuration](docs/architecture.md).

## Repository guide

| Area | Source and verification |
| --- | --- |
| Web apps | [WordDrop](fronted/) · [SATScholar](satscholar/) · [Shared SAT source](sat-core/) |
| Learning material | [Listening maps](content/ml-map/) · [Speaker matching](content/ml-sp/) · [Literature](content/adabiyot/) · [Generators](tools/) |
| Services | [Supabase functions](backend/supabase/functions/) · [Migrations](backend/supabase/migrations/) · [MCP connector](backend/connector/) |
| Maintenance | [Architecture](docs/architecture.md) · [Domains](docs/DOMEN.md) · [Test guide](scripts/qa/) · [Changelog](CHANGELOG.md) |

[Report a bug or suggest a feature](https://github.com/yoldoshevb/worddrop/issues/new/choose) · [Private security reports](SECURITY.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [MIT license](LICENSE) · [Telegram channel](https://t.me/worddrop_uz)
