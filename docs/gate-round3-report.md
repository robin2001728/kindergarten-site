# taste-skill gate 第 3 轮报告

`pnpm build` 通过，Vite 构建完成。此前的 layout check 在 1440×900、820×1180、390×844、320×740 四个视口均为 0 findings。taste-skill gate 第 3 轮仍有 16 项失败；根据 gate 的“rounds used up”停止指示，未继续改动或添加 waiver。

```text
gate: rounds used up; 16 FAIL open
  FAIL spill            div.footer-top.grid > div.footer-contact.flex > div.grid.gap-4 > figure.flex.min-w-0:nth-o  [1440, 390]
       runs 22px past the bottom edge of the panel it sits on (site-root#root > footer.closing.bg-stone-900)
       fix: keep the box inside the panel it starts on: shrink it, or grow the panel to hold it
  FAIL no-visual        main#main > section.home-section.home-two "听孩子说说，在园里的一天"  [1440, 390]
       no picture, effect or mock in this section; a feature section needs a visual
       fix: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits
  FAIL button-styles    (one screen)  [1440, 390]
       3 button styles on one screen: soft, fill #8c6418 ("预约来园参观"); soft, fill #e7dfcf ("在线报名"); pill, fill #8c6418 ("跳到主要内容"); the odd one out: "跳到主要内容"
       fix: one primary and one secondary button: one shape, one height per size, one label size
  FAIL button-styles    (the page)  [1440, 390]
       3 button styles on the page: pill, fill #8c6418 x1 ("跳到主要内容"); soft, fill #8c6418 x6 ("预约来园参观"); soft, fill #e7dfcf x3 ("在线报名")
       fix: one primary and one secondary button: one shape, one height per size, one label size
  FAIL copy-fact        h1#hero-title "给孩子一个每天都想去的幼儿园"  [1440]
       the first screen holds no number, price, date, place, platform or genre
       fix: put one hard fact from the brief on the first screen: a number, a price, a date, the place, the platforms it runs on or a game's genre; take it from the brief or remove the claim
  FAIL off-grid         div.footer-top.grid > div.footer-info.flex > div.flex.items-center > span.title-2 "云时代传承幼儿  [1440, 390]
       left edge at 152px, 8px off a common edge of its section at 144px (3 elements); 1 more in this section off the grid too (dt at 152px)
       fix: move it onto the page margin, or the column edge its section uses
  FAIL off-grid         section.py-16 > div.wrap.mx-auto > div.grid.gap-4 > figure.flex.min-w-0:nth-of-type(2) "二维  [1440]
       left edge at 728px, 6px off a common edge of its section at 722px (4 elements)
       fix: move it onto the page margin, or the column edge its section uses
  FAIL text-contrast    footer.closing.bg-stone-900 > div.wrap.mx-auto > div.footer-legal.grid > p "© 2026 云时代传承幼儿  [1440, 390]
       a caption, label or muted line in #d6d3d1 on #f4efe5 reads 1.3:1 (needs 4.5:1); 4 like it, like "隐私政策", "使用条款", "ICP 备案号待园所提供"
       fix: body text in the ink at 7:1 or more; grey (4.5:1 or more) only for captions and labels
  FAIL empty-area       main#main > section.home-section.home-two "听孩子说说，在园里的一天"  [1440]
       57% of the section is empty: 96px above its first content, 384px of empty rows between its content, 432px under its last (li:nth-of-type(3)), 6% beside content that covers under half the container, in its 1800px of rows
       fix: fill the section: a picture or a second column beside the words, or more of its own content; the section stays one or two screens tall (T-height)
  FAIL heading-order    div.home-hero-bottom:nth-of-type(2) > ul.home-hero-cares > li:nth-of-type(1) > h3.title-3  [1440]
       "安全放在第一位" is an h3 after an h1: a level is skipped
       fix: step down one level at a time (h1, h2, h3): change the tag, not the look; a footer's column heads are h3
  FAIL focus-ring       the removed outline utility  [1440]
       A focus state removed its outline with no visible replacement.
       fix: keep the kit's :focus-visible ring, or put a change of the same strength (a 2px line in --action) in the rule that removes it
  FAIL hero-screen      main#main > section.home-section.home-hero > div.wrap.mx-auto > div.home-hero-bottom "安全放在  [1440]
       a strip docked in the hero is 103px tall: at most 96px on a desktop (SR-1)
       fix: keep the hero's content between the nav and 24px above the fold (and the action bar): shorten the picture or the text; a docked strip 96px at most
  FAIL section-height   site-root#root > footer.closing.bg-stone-900 "云时代传承幼儿园地址长沙市岳麓区 待园所提供：详细地址电话待园所提供：咨询电话邮"  [1440]
       the section starts at 5592px, 192px below the screen grid (6 x 900px): sections start on whole screens (SR-2)
       fix: make every section above it exactly one or two screens tall, so this one starts on a whole screen
  FAIL section-height   main#main > section.home-section:nth-of-type(4) "参观三步走 · 环境掠影三步就能来园里看看照片仅展示环境与设施；儿童照片将在取得"  [1440]
       the section's content does not fit it: its lowest content ends 888px below its top, past 836px (the section less 64px of bottom padding) (SR-2)
       fix: fit the content above the section's bottom padding (--padb), or make it two screens (.g2) in two groups
  FAIL section-air      main#main > section.home-section:nth-of-type(4) > div.wrap.mx-auto > div.home-news-mini "园  [1440]
       a top border across 100% of the container, between the section's content: sections and their parts are told apart by air and ground, not lines (SR-3)
       fix: take the rule out: sections and their parts are parted by their ground and the air between them
  FAIL collide          site-root#root > header.nav.fixed "云时代传承 预约参观"  [390, 320]
       at the top of the page the fixed bar covers the picture "img: 一间明亮的空教室，课桌整齐摆放，窗边透进自然光": nothing scrolls it out from under the bar
       fix: on a phone nothing lies on anything else: let the section grow with its content (min-height for its screens, never a fixed height; --hm: 2 when it needs two) or cut what it holds; keep pictures and cards off the buttons;
  FAIL collide          site-root#root > div.fixed.inset-x-0 "电话待提供 预约来园参观"  [390, 320]
       at the end of the page the fixed bar covers "隐私政策": the page cannot scroll further, so it stays under the bar
       fix: on a phone nothing lies on anything else: let the section grow with its content (min-height for its screens, never a fixed height; --hm: 2 when it needs two) or cut what it holds; keep pictures and cards off the buttons;
  FAIL no-visual        main#main > section.home-section:nth-of-type(4) "三步就能来园里看看"  [390]
       no picture, effect or mock in this section; a feature section needs a visual
       fix: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits
  15 WARN (not blocking), first: nav site-root#root > header.nav.fixed > nav.; copy-headline h1#hero-title "给孩子一个每天都想去的幼儿园"; heading-scale div.home-screen-group.home-screen-group-; photo-credit main#main > section.home-section.home-ta; nav-family site-root#root > header.nav.fixed
  A FAIL you judge false: add {"check": "<id>", "target": "<its where, enough to name that one finding>", "reason": "<why, 12+ characters>"} to .taste-skill/waivers.json (one finding each, 5 at most, never for kit-edited or checker-gaming); it goes in your report. Never edit the kit's files or hide the page from the checker.
  Stop fixing: put these open FAILs and the waivers in your report, then finish.
GATE: OPEN 16 (rounds used up)
```
