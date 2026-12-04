# The site in two languages

The plan for `konzilo/konzilo-demo#6`: the demo in British English, its main language, and Swedish, each under its prefix, with every post, term, menu and setting translated and the release checks run in both. It is written against Konzilo 0.25.0 as its integration branch holds it (`content-format.md`, *Several languages*; ADR 0042, ADR 0025, ADR 0033) and Konzilo Design 0.25.0, ahead of the releases of `konzilo/konzilo#119` (0.25.0) and `konzilo/konzilo#120`. The Swedish is written; the build is the wiring and the checks in *The build's steps* below. What could not be settled before the releases is under *Open until the releases*.

## The two languages

- **The site description** declares `"languages": ["en_GB", "sv_SE"]` in place of `"language": "en_GB"`, British English first, so it is the main language: the target of `/`, the language of `x-default`, and the language whose settings file holds the choices that are one for the site. The prefixes are `en` and `sv`, each language's subtag, since the site has one variant of each.
- **Every address moves under its prefix,** the main language's too (ADR 0042): `/solutions/` becomes `/en/solutions/`, and its Swedish translation is `/sv/losningar/`. `/` answers with a `301` to `/en/`. Each English post keeps its address without the prefix among its old addresses, so every link to the one-language site still leads to its page.
- **The types' and taxonomies' addresses** are one per language where Swedish words suit, as below. The search page's and the article feed's are one address for every language in the core (`search.address` and a type's `feed` take one path), so they stand at `/sv/search/` and `/sv/insights/feed/`: see *Open until the releases*.

| What | British English | Swedish |
|---|---|---|
| `page` | `/en/{path}/` | `/sv/{path}/`, each page's own Swedish slug |
| `canvas` | `/en/go/{slug}/` | `/sv/kampanj/{slug}/` |
| `article` | `/en/insights/{slug}/` | `/sv/insikter/{slug}/` |
| `case-study` | `/en/customers/{slug}/` | `/sv/kunder/{slug}/` |
| `job` | `/en/about/careers/{slug}/` | `/sv/om-oss/karriar/{slug}/` |
| `category` | `/en/insights/category/{path}/` | `/sv/insikter/kategori/{path}/` |
| `topics` | `/en/insights/topic/{slug}/` | `/sv/insikter/amne/{slug}/` |
| `authors` | `/en/insights/author/{slug}/` | `/sv/insikter/skribent/{slug}/` |
| `solutions` | none | none |
| the article feed | `/en/insights/feed/` | `/sv/insights/feed/` |
| search | `/en/search/` | `/sv/search/` |

The job's address follows the Swedish Careers page, `om-oss/karriar`, as the English one follows `about/careers`.

## Where the Swedish is written

`design/content/` stays the one place a text is written. The English stays where it is, at the folder's root, unchanged; each Swedish translation is in `design/content/sv-SE/`, at the same path as its original: `sv-SE/articles/can-your-roof-carry-solar-panels.md` is the translation of `articles/can-your-roof-carry-solar-panels.md`. The pair is made by the path alone, in the design; the build writes the `translationKey` the two content files share (*The build's steps*). The main language at the root, with no folder, keeps every English file and link as it was, and keeps a one-language site's form for the language that is the site's first.

A Swedish file has the form of its original (`content/README.md`, `editorial.md`), with these differences:

- **Every text is Swedish:** the title, the breadcrumb, the teaser, the description, the eyebrow, the headline, the subheadline, the standfirst, the excerpt, a case study's `location` and `built`, a vacancy's `team`, every alt text and caption, and the body.
- **Its own address.** A page and a canvas give theirs as `address`, as their originals do, without the language's prefix, the type's address in Swedish: `address: /losningar/solceller-pa-tak/`. An article, a case study and a vacancy give their slug as `slug`, after the title, since the file's name is its original's. The start page keeps `address: /`. The 404 page and the bands have none.
- **Links lead to Swedish addresses,** without the prefix, as the table under *The addresses* gives them: `[kontakta oss](/kontakt/)`. A link to the search page, the feed and the document stays as it is: `/search/`, `/insights/feed/`, `/documents/sample-site-assessment-report.pdf`. The build reads every link of a Swedish file in Swedish addresses and every link of an English one in English addresses, and adds the prefix.
- **Values held the same in each language are copied as they are:** `date`, `modified`, `status`, a case study's `customer`, `industry`, `contract`, `solarCapacity`, `storageCapacity`, `chargePoints`, `inService` and `featured`, a vacancy's `location`, `employment` and `closingDate`, the pictures' ids and focal points, `noindex`, and `publishedWith`, which names the English files and the build reads as their translations in the file's own language. A select's values stay the English options, since a select has one list for every language (ADR 0042); the Swedish words for them are in `sv-SE/site.json` under `fields` (below).
- **Terms in a post** are named by their English slugs, `category: ["guides"]`, as the file names them in the design; the build names the Swedish files. A post list's `include` names the term's Swedish slug, `include="solutions:solceller-pa-tak"`, since it is written in the body; a post list's `where` keeps the select's English value, `where="industry=Logistics and warehousing"`.
- **Directives** keep their names, their attributes and their values but three: `anchor` and a heading's `<a id>`, which are Swedish slugs (*Anchors* below); a post list's `empty`, a text; and a form's `button` where one is given.
- **A term** is `sv-SE/<collection>/<English slug>.json`, holding `name`, `slug`, its Swedish slug, and `description`, in Swedish. An author's image is its original's and is not repeated. The build carries over the name and the slug; the description waits (*Open until the releases*).
- **`sv-SE/site.json`** has the form of `site.json`, every text Swedish and every link Swedish: the title, the slogan, the description, the publisher, the header, the menu, the footer, the forms, the cookie declaration's note and the templates' words. It adds `fields`: for each type of the site's own, each field's Swedish label, and for each select its options' Swedish words by their English values, which the templates show (*The build's steps*, step 5).
- **`sv-SE/system/search.md`** is `system/search.md` in Swedish: the table of the search page's words in the core's keys, each the site's own or marked as the core's own Swedish text where that reads well, and the example query `batteri`.

`scripts/demo-content.mjs` leaves `design/content/sv-SE/` out until the build carries it over, so that the English demo is made and checked as before while the translations wait.

### The addresses

Each page's and post's Swedish address, the start page's and the 404 page's beside them. Links in the Swedish texts use these.

| English | Swedish |
|---|---|
| `/` Home | `/` Startsida, slug `start` |
| `/solutions/` | `/losningar/` |
| `/solutions/rooftop-solar/` | `/losningar/solceller-pa-tak/` |
| `/solutions/battery-storage/` | `/losningar/batterilager/` |
| `/solutions/fleet-charging/` | `/losningar/laddning-for-fordonsflottor/` |
| `/solutions/ampfield-pilot/` | `/losningar/ampfield-pilot/` |
| `/industries/` | `/branscher/` |
| `/industries/logistics/` | `/branscher/logistik/` |
| `/industries/manufacturing/` | `/branscher/tillverkning/` |
| `/industries/retail/` | `/branscher/handel/` |
| `/customers/` | `/kunder/` |
| `/customers/norrvik-logistics/` and the other case studies | `/kunder/norrvik-logistics/`, the same slugs, the customers' names |
| `/insights/` | `/insikter/` |
| `/about/` | `/om-oss/` |
| `/about/team/` | `/om-oss/team/` |
| `/about/careers/` | `/om-oss/karriar/` |
| `/contact/` | `/kontakt/` |
| `/faq/` | `/fragor-och-svar/` |
| `/privacy-policy/` | `/integritetspolicy/` |
| `/cookie-policy/` | `/cookiepolicy/` |
| `/accessibility/` | `/tillganglighet/` |
| `/go/site-assessment/` | `/kampanj/platsbesok/` |
| the 404 page | the 404 page, `sv-SE/system/not-found.md` |

The articles, by their English files:

| English file | Swedish slug |
|---|---|
| `a-year-of-charging-at-norrviks-jonkoping-depot` | `ett-ar-med-laddning-pa-norrviks-depa-i-jonkoping` |
| `ampfield-pilot-now-steers-the-loads-that-can-wait` | `ampfield-pilot-styr-nu-lasterna-som-kan-vanta` |
| `can-your-roof-carry-solar-panels` | `klarar-ditt-tak-solpaneler` |
| `charging-a-fleet-on-a-limited-grid-connection` | `ladda-en-fordonsflotta-pa-en-begransad-natanslutning` |
| `depot-chargers-in-a-leased-warehouse` | `depaladdare-i-ett-hyrt-lager` |
| `does-solar-pay-in-a-northern-winter` | `lonar-sig-solel-en-nordisk-vinter` |
| `fast-chargers-are-outgrowing-their-connections` | `snabbladdarna-vaxer-ur-sina-natanslutningar` |
| `grid-capacity-is-now-the-scarce-resource` | `natkapaciteten-ar-nu-den-bristande-resursen` |
| `kessel-packaging-joins-our-case-studies` | `kessel-packaging-blir-ett-av-vara-referensprojekt` |
| `kessel-packagings-battery-after-its-first-year` | `kessel-packagings-batteri-efter-forsta-aret` |
| `on-site-solar-in-your-sustainability-report` | `egen-solel-i-hallbarhetsredovisningen` |
| `selling-a-building-with-solar-on-the-roof` | `att-salja-en-byggnad-med-solceller-pa-taket` |
| `the-last-westerport-roof-goes-live` | `det-sista-taket-hos-westerport-tas-i-drift` |
| `we-now-ask-the-grid-before-we-make-an-offer` | `vi-fragar-natagaren-innan-vi-lamnar-offert` |
| `what-a-battery-earns-beyond-peak-shaving` | `vad-ett-batteri-tjanar-utover-effekttoppskapning` |
| `what-a-solar-roof-costs-in-2026` | `vad-solceller-pa-taket-kostar-2026` |
| `what-a-solar-roof-needs-in-thirty-years` | `vad-solcellerna-pa-taket-behover-pa-trettio-ar` |
| `what-fire-safety-a-battery-needs` | `vilket-brandskydd-ett-batteri-behover` |
| `what-to-have-ready-for-a-site-assessment` | `vad-du-ska-ha-redo-infor-platsbesoket` |
| `when-the-power-price-goes-below-zero` | `nar-elpriset-gar-under-noll` |
| `which-meters-a-site-needs` | `vilka-matare-en-anlaggning-behover` |
| `who-carries-what-in-a-power-purchase-agreement` | `vem-bar-vad-i-ett-elkopsavtal` |
| `your-electric-fleet-in-your-emissions-report` | `elfordonen-i-klimatredovisningen` |

The vacancies: `electrical-design-engineer-gothenburg` is `elkonstruktor-goteborg`, `field-service-technician-leeds` is `servicetekniker-leeds`, `project-manager-rotterdam` is `projektledare-rotterdam`.

The terms, by their English slugs:

| Taxonomy | English | Swedish name | Swedish slug |
|---|---|---|---|
| category | Guides, `guides` | Guider | `guider` |
| category | Market and policy, `market-and-policy` | Marknad och politik | `marknad-och-politik` |
| category | Company news, `company-news` | Nyheter | `nyheter` |
| topics | Solar, `solar` | Solel | `solel` |
| topics | Storage, `storage` | Energilager | `energilager` |
| topics | Charging, `charging` | Laddning | `laddning` |
| topics | Financing, `financing` | Finansiering | `finansiering` |
| topics | Grid, `grid` | Elnät | `elnat` |
| topics | Reporting, `reporting` | Rapportering | `rapportering` |
| solutions | Rooftop solar, `rooftop-solar` | Solceller på tak | `solceller-pa-tak` |
| solutions | Battery storage, `battery-storage` | Batterilager | `batterilager` |
| solutions | Fleet charging, `fleet-charging` | Laddning för fordonsflottor | `laddning-for-fordonsflottor` |
| solutions | Ampfield Pilot, `ampfield-pilot` | Ampfield Pilot | `ampfield-pilot` |
| authors | each author | the same name | the same slug |

### Anchors

An anchor is a Swedish slug, in lowercase ASCII letters, digits and hyphens. Those linked from another file are these, and a translator chooses the others, the same in the file's own links to them:

| English | Swedish |
|---|---|
| `/about/careers/#how-we-hire` | `/om-oss/karriar/#sa-anstaller-vi` |
| `/about/careers/#open-positions` | `/om-oss/karriar/#lediga-tjanster` |
| `/faq/#buying-or-power-purchase` | `/fragor-och-svar/#kopa-eller-elkopsavtal` |
| `/privacy-policy/#video` | `/integritetspolicy/#video` |

## How the Swedish is written

As a Swedish editor at a Swedish energy company writes for the operations, property and finance managers who buy from it: Ampfield's own voice, plain and concrete, written by engineers, figures over adjectives, no hype (`README.md`, *The brand*). Not translated word for word: a Swedish sentence says what the English one says, in the order and the words a Swedish writer would choose.

- **Svenska skrivregler** (Språkrådet): sentence case in headings; ”…” for quotations, ’…’ inside them; the en dash in ranges and between places, `6–9 år`, `öst–väst`; compounds written together, `solcellsanläggning`, never split.
- **Numbers:** a decimal comma, `9,4 MWp`; a space between groups of three digits from 1 000, `3 800 laddpunkter`, `1 300 MWh`, but never in a year; per cent after a space, `38 %`; a unit after a space, `kWh`, `MWp`, `m²`; amounts in euros as the English has them, written `1,2 miljoner euro`, `0,08 euro per kWh`; ordinal numbers `1:a`, `2:a` only where a word will not do.
- **Dates and times:** `15 december 2027`, `den 3 november 2026` in running text, months and weekdays in lowercase; `kl. 07.00`.
- **Telephone numbers:** Swedish ones as a Swede writes them, `031-390 06 00`, `040-628 04 00`; the Leeds number as it is, `+44 113 496 0420`. E-mail addresses as they are.
- **Abbreviations** sparingly: `t.ex.`, `bl.a.`, `ca`, `inkl.`, `s.k.`; no `etc.`.
- **The reader is `du`,** the company `vi`: `din anläggning`, `ditt tak`, `ditt företag`.
- **Swedish words where Swedish has one:** `e-post`, `webbplats`, `referensprojekt`, `sista ansökningsdag`, `synpunkter`. No `case`, `deadline`, `feedback`, `adressera`, `i termer av`, `on-site`, `peak`.
- **A table** keeps its caption as its title above it, and its note under it: `Källa: …` for a source, `Anm.: …` for how to read the figures.
- **Names stay as they are:** the companies (Ampfield Energy AB, Norrvik Logistics, Brantevik Foods, Lindhagen Furniture, Westerport Retail Parks, Kessel Packaging), Ampfield Pilot, the people. A name ending in s, x or z takes no genitive s: `Norrvik Logistics anläggningar`, `Kessel Packagings batteri`.
- **Places in Swedish:** Göteborg, Malmö, Jönköping, Värnamo, Skåne, Rotterdam, Dordrecht, Leeds; Sverige, Danmark, Nederländerna, Storbritannien, norra England.
- **The sample report** is in English. A Swedish link to it says so: `ett exempel på en rapport (på engelska)`.

### Words

The words every Swedish file uses for Ampfield's own things, so that the pages agree.

| English | Swedish |
|---|---|
| On-site energy for industry (the slogan) | Energi på plats för industrin |
| site (a customer's) | anläggning; the building itself, byggnad or fastighet |
| on site, on-site | på plats, på anläggningen, egen (`egen solel`) |
| rooftop solar | solceller på tak |
| solar panels, a solar system | solpaneler, en solcellsanläggning |
| battery storage, a battery | batterilager, ett batteri |
| fleet charging | laddning för fordonsflottor |
| depot charging, a depot charger | depåladdning, en depåladdare |
| charge point, charger | laddpunkt, laddare (laddstation where it is the post) |
| fast charger | snabbladdare |
| peak shaving, a peak | effekttoppskapning, en effekttopp |
| grid connection | nätanslutning |
| the grid | elnätet, nätet |
| network operator, DSO | nätägaren, elnätsföretaget |
| grid fees, network charges, network tariffs | nätavgifter, nättariffer |
| grid capacity, congestion | nätkapacitet, kapacitetsbrist |
| power purchase agreement, PPA | elköpsavtal, with (PPA) the first time in a text |
| bought outright | köpt direkt, att köpa anläggningen |
| payback, pays for itself in | återbetalningstid, är återbetald på |
| self-consumption, used on site | egenanvändning, används på plats |
| yield, output | produktion, årsproduktion |
| east–west, south-facing | öst–väst, söderriktad |
| membrane roof, profiled sheet roof, standing seam | tak med tätskiktsduk, profilerad plåt, falsad plåt |
| ballast | ballast |
| structural check of the roof | hållfasthetskontroll av taket |
| switchboard, switchgear | elcentral, ställverk |
| inverter | växelriktare |
| operations centre | driftcentral |
| handover | överlämning |
| site assessment, book a site assessment | platsbesök, boka ett platsbesök |
| case study, case studies | referensprojekt |
| Measure only, or control too? / Measure only / Control too | Bara mäta, eller även styra? / Bara mäta / Även styra |
| flexible loads; cold stores, air compressors, water heaters | flexibla laster; kylrum, tryckluftskompressorer, varmvattenberedare |
| heat pump | värmepump |
| sustainability report, emissions report | hållbarhetsredovisning, klimatredovisning |
| Solutions, Industries, Insights, About, About us, Team, Careers, Contact | Lösningar, Branscher, Insikter, Om oss, Om oss, Team, Karriär, Kontakt |
| Customers | Kunder |
| Logistics and warehousing, Manufacturing, Retail and commercial property | Logistik och lager, Tillverkning, Handel och kommersiella fastigheter |
| Questions and answers | Frågor och svar |
| Privacy policy, Cookie policy, Accessibility statement | Integritetspolicy, Cookiepolicy, Tillgänglighetsredogörelse |
| Newsletter | Nyhetsbrev |
| Chief Executive Officer | vd |
| Chief Technology Officer | teknikchef |
| Head of Engineering and Delivery | chef för projektering och leverans |
| Head of Energy Services | chef för energitjänster |
| Chief Financial Officer | finanschef |
| Head of People and Safety | chef för personal och säkerhet |
| Country Manager, Netherlands; United Kingdom | landschef, Nederländerna; Storbritannien |
| Energy Market Analyst | energimarknadsanalytiker |
| the customers' speakers: Head of Property, Operations Director, Chief Executive, Head of Sustainability, Plant Manager | fastighetschef, driftchef, vd, hållbarhetschef, fabrikschef |
| Change privacy settings, Withdraw consent, Accept all, Reject optional, Customise; Necessary, Marketing | the core's Swedish words: Ändra integritetsinställningar, Återkalla samtycke, Acceptera alla, Neka valfria, Anpassa; Nödvändiga, Marknadsföring |
| By {authors} • Published {date} in {category} (the meta line) | Av {authors} • Publicerad {date} i {category} |
| retail park | handelsområde |
| landlord supply | fastighetsel |
| export, export limit; import | mata in, inmatning, inmatningsgräns; uttag |
| renewable certificates | ursprungsgarantier |
| location-based, market-based; scope 1, scope 2 | platsbaserad, marknadsbaserad metod; scope 1, scope 2 |
| day-ahead price, the day-ahead market | spotpris, dagen före-marknaden |
| grid services | stödtjänster |
| load management | lastbalansering |
| fire service isolation switch | brandmansbrytare |
| cold store, the building; the rooms | kyllager; kylrum |
| Registered office: Gothenburg | Styrelsens säte: Göteborg |
| Storage capacity, MWh (a case study's fact) | Batterikapacitet, MWh, since lager reads as a warehouse on a logistics customer's page |

## What of the site's own is per language

ADR 0042 holds a field of the site's own per language or the same in each as its `translated` says, else as its kind is. The site description says it on every field and setting of the site's own, so that nothing rests on the default:

- **`case-study`:** `customer` is `"translated": false`, a name the same in each; `location` and `built` are `true`; `industry`, `contract`, the numbers, `inService` and `featured` are `false`, as their kinds are.
- **`job`:** `team` is `true`; `location`, `employment` and `closingDate` are `false`.
- **The settings of the site's own:** every text is `"translated": true`: `headerActionLabel`, `headerMenuWord`, `headerSearchWord`, `footerAbout`, `footerNote`, `cookieDeclarationNote`, `articleMoreLabel`, `caseStudyFactsHeading`, `caseStudyMoreHeading`, `caseStudyMoreLabel`, `vacancyApplyLabel`, `vacancyMenuLabel`, `vacancyOthersHeading`, `vacancyAllLabel` and `vacancyAllAnchor`, the anchor being the Swedish page's own. A choice of a post (`headerActionPage`, `articleMorePage`, `caseStudyMorePage`, `vacancyAllPage`) and of an insert (`caseStudyClosing`, `termNewsletter`) is one, and each language's settings file holds the chosen post's translation in it.
- **The core's settings:** the site's title, `search.description`, the article's meta line, each form's confirmation and the consent texts are translated in the core; the demo gives the first four in each language and leaves the consent texts to the core's own in each, as it does now. The legal pages, the 404 page and the start page are each one choice, of the English post, whose Swedish translation each Swedish page shows.
- **The fields' labels,** which a case study's and a vacancy's facts show to visitors, are given in both interface languages, `"label": { "en": "Customer", "sv": "Kund" }`, from `sv-SE/site.json`'s `fields`, and the types' too (`Referensprojekt`, `Ledig tjänst`, `Band`).

## The start page and the 404 page

- **The start page** is Home in both: the English page `pages/index.md`, chosen in the main language's settings, at `/en/`, and its translation `sv-SE/pages/index.md` at `/sv/`, each the other's `hreflang` alternate, `x-default` the English one. The intake writes them as `start/en-GB.page.md` and `start/sv-SE.page.md`. ADR 0042 refuses the choice until the page has a translation in every language, which it has.
- **The 404 page** is `system/not-found.md`, chosen in the main language's settings, and its translation `sv-SE/system/not-found.md`, which the intake writes as `not-found/sv-SE.md` and the site shows at every address under `/sv/` it has nothing at.

## The release checks in both languages

As the triage settled (the issue's last comment), each a choice Thomas may veto:

- **`npm run check`** builds every address of `README.md`'s table in both languages, each under its prefix, and the root's `301` to `/en/`; every post and term of `design/content/` in its place, and of `design/content/sv-SE/` in its Swedish place; each page with its other language as its `hreflang` alternate and the main language's as `x-default`; and the term pages in both.
- **`npm run check:seed`** reads the two languages' demo content as the seed will: one source file per language under one ID for each pair, and the publishing set in each language.
- **The visitor's check** (`image/checks/visitor.mjs`) runs in both languages: the search from the ready line finds `battery` under `/en/` and `batteri` under `/sv/`; the redirect rule, the landing page kept from the sitemap and search, the document, the scheduled posts and the publishing set, the draft in the Reviewer's live preview, and the share link are each checked in English and in Swedish; and the language switcher of a page leads to its translation. The Editor's save in Swedish is timed as the English one is.
- **The shots** (`scripts/shoot.mjs`) cover every page kind in British English, as now under their `/en/` addresses, and one of each kind in Swedish: the start page, a solution, an industry, Solutions, Industries, Customers, a case study, Insights, an article, a category, a topic, an author, About us, Team, Careers, a vacancy, Contact, Questions and answers, a legal page, the search page, the 404 page and the landing page; and the header's menu open in Swedish, whose labels are the longest.
- **A local copy in two languages** comes from the demo, so that #120's panes can be shown: `npm run dev` from `demo-content/`, and the image's Forgejo seeded with each pair as one post.

## The build's steps

Once the core's releases of #119 and #120 and Konzilo Design's that goes with them are out, as `docs/agents/releasing.md` says:

1. **Take up the releases,** shots before and after, as `releasing.md` says, the site in one language first, so that the releases' own changes are seen apart from the second language.
2. **The site description:** `languages`, each type's and taxonomy's address per language as in the first table, `translated` on every field and setting of the site's own, the labels in both interface languages, and each form's `button` by locale where the core takes one (`assessment`: `{ "en_GB": "Book your assessment", "sv_SE": "Boka platsbesöket" }`).
3. **`scripts/demo-content.mjs`** reads `design/content/sv-SE/` beside the root: each Swedish file paired with its original by path; a source file per language, `<collection>/<tag>/<ID>.md`, under the ID of its original, from which the intake writes the shared `translationKey`; the Swedish slug from `slug` or `address`; links resolved in each language's addresses; terms per language, `<collection>/<tag>/<ID>.json`, named in each, with the name and slug from `sv-SE/<collection>/`; the menus as `menus/<tag>/<menu>.json` from each language's `site.json`; the settings as one source `settings.json` with each translated setting by locale; `publishedWith` in each language; and the checks of what it may read, the legal links and the forms held to `sv-SE/site.json` too. It stops at a Swedish file with no original, an original with no Swedish file, or a key the original has not got but `slug` and `address`.
4. **The search page's words** in both languages: `texts: { en_GB: { search: … }, sv_SE: { search: … } }` in `astro.config.mjs`, `src/lib/search-texts.js` reading `sv-SE/system/search.md` beside `system/search.md`.
5. **The templates:** `src/lib/facts.js` shows a field's label in the page's language, and a select's value in the page's language from `sv-SE/site.json`'s `fields`, until the core shows options by language; the case study's industry links to the industry page in the page's language. `src/layouts/Site.astro` and the frame are checked for any English word left: the publisher's details, the slogan, `Registered office` and the footer's lines.
6. **The checks,** as *The release checks in both languages* says, and `npm run check` and `npm run check:seed` with no refusal and no warning.
7. **The documents:** `design/README.md` (*The site*: two languages, the table with both addresses), `content/README.md` (the `sv-SE/` folder, and the Swedish style beside the English), `docs/agents/status.md`, and this file cut to what stays true once built: *Where the Swedish is written*, the style and the words.
8. **The image,** released as `releasing.md` says, its changelog saying that the demo is in two languages.

## Open until the releases

What this plan could not settle without the releases, and what the build does with each:

- **A form's labels, help texts and options have one text for every language** in the core at 0.25.0 (`src/site-description.js`, a field's `label`, `help` and `options` are strings; only `button` may be one by locale). The Swedish contact, assessment and newsletter forms would show English. `sv-SE/site.json` holds every label, help text, option and confirmation in Swedish, ready for the core to take them. The build files this in the core, as `AGENTS.md` says of a fault found in Konzilo, and takes up its release; until then it is noted in `design/gaps.md`.
- **A term's description is one in every language** (ADR 0042: a description that differs between languages is refused), so each author's biography and each category's and topic's deck on its Swedish page would be English. `sv-SE/authors/`, `sv-SE/categories/`, `sv-SE/topics/` and `sv-SE/solutions/` hold each in Swedish. This is a choice in ADR 0042, not a fault, so it is put to Thomas: whether a term's description should be per language. Until he says so, the build carries over the Swedish names and slugs alone.
- **A select's options are one list,** shown as they are stored, so a case study's industry and contract and a vacancy's office and employment would be English on a Swedish page. The demo's templates show them in the page's language from `sv-SE/site.json`'s `fields` (step 5); whether the core should give a select's options a label per language is a feature request for its own issue.
- **The search page's and the feed's address** are one for every language, so Swedish has `/sv/search/` and `/sv/insights/feed/` beside `/sv/insikter/`. A feature request, an address by locale as a type's, for the core.
- **The publisher's details** are a part of the core's `search` group, held in the main language's file, so the footer's address says `Gothenburg, Sweden` on a Swedish page too; `sv-SE/site.json` gives `Göteborg, Sverige` and `Bolagsverkets aktiebolagsregister`. The build checks what the release does with them, and notes the gap where it stands.
- **The slogan** is the design file's (`project.slogan`), one text; `sv-SE/site.json` gives the Swedish. The build checks whether Konzilo Design's header shows it, and asks for a slogan by language there if it does.
- **A group's translated setting in demo content** is read from the main language's file alone (ADR 0025), so the seed may give the image's Forgejo the meta line and the forms' confirmations in English for Swedish too. The build checks that `npm run check:seed` keeps the Swedish ones; if it does not, it is a fault in the core's seed.
- **A post list's `include` in a Swedish post** names the term's Swedish slug; the build checks that the release reads it so, else writes the English slug.
- **The sample report** stays in English, its entry in the document library given a Swedish title by locale where the release takes one. A Swedish PDF is not part of this issue.
- **The 404 page per language:** `src/pages/404.astro` builds one `404.html`; the build checks how the release serves `/sv/` addresses not found, and gives the template a route per language if it must.
- **The redirect rule** `/references/` leads to Customers by the post's ID, so to `/en/customers/`; no Swedish rule is added.

## What is translated

The counts of `design/content/sv-SE/` against `design/content/`, each kind complete:

| Kind | Translated |
|---|---|
| Pages | 20 of 20, the start page among them |
| The landing page | 1 of 1 |
| The 404 page | 1 of 1 |
| Articles | 23 of 23, the draft and the two scheduled among them |
| Case studies | 5 of 5, the scheduled one among them |
| Vacancies | 3 of 3 |
| Bands | 2 of 2 |
| Terms | 17 of 17: 4 authors, 3 categories, 6 topics, 4 solutions |
| Menus | 3 of 3: the main menu's 18 entries with the lines under the 14 of the second level, the 4 social links, the 4 links under the search box |
| Settings of the site's own | 15 of 15 texts, and the core's title, description, publisher and the 3 forms' confirmations; the meta line's Swedish format is under *Words*, since `scripts/demo-content.mjs` holds the English one |
| The forms | 3 forms, 19 fields with their labels, help texts and options, and the assessment's button |
| The search page's words | 13 of 13, 9 of them marked as the core's own Swedish text |
| Fields of the site's own | the labels of 14 fields and of 3 types, and the words of 4 selects' 12 options |

A Swedish file in `sv-SE/` that an editor changes later is changed with its original, as one post's two languages are.
