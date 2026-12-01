import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, ExternalLink, GraduationCap, Lightbulb, ShieldCheck } from "lucide-react";

const models = [
  [
    "Anthropic",
    "Claude Fable 5.2 & Mythos 5.2",
    "November 9",
    "Anthropic reports up to 30% faster output than Fable 5.1, with improvements in coding, reasoning and visual understanding. Mythos is restricted to approved cybersecurity and biomedical research organizations.",
    "$8 / $40",
    "https://www.anthropic.com/claude-fable-and-mythos-5-2"
  ],
  [
    "OpenAI",
    "GPT-6.2 Astra & Sol",
    "November 17",
    "Astra targets complex professional work, while Sol is designed for everyday tasks. Astra features a reported 20% API price reduction and a context window of approximately 1.05 million tokens.",
    "$8 / $40 (Astra)",
    "https://www.testingcatalog.com/openai-launches-gpt-6-2-astra-and-sol-on-chatgpt-and-apis/"
  ],
  [
    "Google",
    "Gemini 4 Carbon, Hydrogen & Neon",
    "November 10, 12 & 18",
    "Carbon targets demanding long-running projects, Hydrogen everyday tasks, and Neon balances the two. Neon is available through Antigravity, CLI and IDE extensions.",
    "$1.50 / $7.50 (Hydrogen); Neon approximately twice that",
    "https://9to5google.com/2026/11/18/gemini-4-neon-announcement/"
  ]
];
const cyber = [
  [
    "OpenSSH “SSHole”",
    "CVE-2026-123158",
    "An authentication bypass has been reported affecting certain musl libc systems without PAM, with a CVSS score of 8.1 and inclusion in CISA’s KEV catalog on November 9.",
    "Check affected Alpine-based images and embedded systems. Consult the advisory, upgrade affected OpenSSH installations to 10.6p2 and restart sshd.",
    "https://access.redhat.com/security/cve/CVE-2026-123158"
  ],
  [
    "VMware vCenter",
    "CVE-2026-123890",
    "The Canadian Centre for Cyber Security advisory dated November 19 reports exploitation in the wild according to open-source reports.",
    "Apply the Broadcom update and restrict management access to a VPN or management network.",
    "https://cyber.gc.ca/en/alerts-advisories/vmware-security-advisory-av26-1185"
  ],
  [
    "VMware ESX",
    "CVE-2026-41709",
    "This logging vulnerability reportedly was added to CISA’s KEV catalog in early November, with a November 11 remediation deadline.",
    "Review the advisory and update affected ESX hosts.",
    "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/430d404"
  ]
];
const watch = [
  {
    "platform": "Cinema",
    "items": [
      [
        "Çakallarla Dans 8: Şututgart Çıkarması",
        "Nov 6",
        "Turkish comedy sequel."
      ],
      [
        "Godzilla Minus Zero",
        "Nov 13",
        "The next Japanese Godzilla film."
      ],
      [
        "Buruk Noel",
        "Nov 13",
        "Pedro Almodóvar’s latest film."
      ],
      [
        "The Hunger Games: Sunrise on the Reaping",
        "Nov 20",
        "A new installment in the franchise."
      ],
      [
        "Artakalan",
        "Nov 20",
        "A new film by Yeşim Ustaoğlu."
      ],
      [
        "Hexe: Sihir Krallığı",
        "Nov 27",
        "A late-November cinema release."
      ]
    ],
    "url": "https://www.webtekno.com/kasim-2026-vizyona-girecek-filmler-h228094.html"
  },
  {
    "platform": "Netflix",
    "items": [
      [
        "Black Doves — Season 2",
        "Nov 5",
        "Espionage thriller returns."
      ],
      [
        "Bir Başkadır — Season 2",
        "Nov 12",
        "The Turkish drama returns with four episodes."
      ],
      [
        "The Altruists",
        "November",
        "A miniseries about the collapse of FTX, starring Julia Garner and Anthony Boyle."
      ]
    ],
    "url": "https://www.teknoblog.com/netflix-turkiye-kasim-2026-yeni-dizi-ve-filmler/"
  }
];
const Photo = ({ id, alt }: { id: string; alt: string }) => <img loading="lazy" src={`https://images.unsplash.com/${id}?w=1000&q=85&fit=crop`} alt={alt} className="h-44 w-full object-cover transition duration-500 group-hover:scale-105" />;
const modelColors = ["from-orange-500/30 to-rose-500/10 border-orange-300/50", "from-emerald-500/30 to-teal-500/10 border-emerald-300/50", "from-blue-500/30 to-violet-500/10 border-blue-300/50"];
const securityColors = ["border-rose-300 bg-rose-50", "border-orange-300 bg-orange-50", "border-amber-300 bg-amber-50"];
const learningColors = ["bg-violet-50 border-violet-200", "bg-sky-50 border-sky-200", "bg-emerald-50 border-emerald-200"];
const Source = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-purple-700 hover:underline">{children}<ExternalLink size={14}/></a>;
const Heading = ({ eyebrow, title, description, dark = false }: { eyebrow: string; title: string; description?: string; dark?: boolean }) => <div className="mb-7"><p className={dark ? "text-xs font-bold uppercase tracking-[0.22em] text-cyan-300" : "text-xs font-bold uppercase tracking-[0.22em] text-violet-700"}>{eyebrow}</p><h2 className={dark ? "mt-2 text-2xl font-black tracking-tight text-white md:text-4xl" : "mt-2 text-2xl font-black tracking-tight text-slate-900 md:text-4xl"}>{title}</h2>{description && <p className={dark ? "mt-3 max-w-3xl text-slate-200 leading-7" : "mt-3 max-w-3xl text-slate-600 leading-7"}>{description}</p>}</div>;
const IssueSixPage: React.FC = () => {
  return <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-violet-50 text-slate-900 pb-20">
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-violet-700 to-fuchsia-600 pt-32 pb-20 text-white">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 80% 20%,#38bdf8 0,transparent 30%),radial-gradient(circle at 20% 90%,#a855f7 0,transparent 35%)" }} />
      <div className="container relative mx-auto max-w-6xl px-5">
        <Link to="/community" className="mb-8 inline-flex items-center gap-2 text-sm text-indigo-100 hover:text-white"><ArrowLeft size={16}/> Back to Community</Link>
        <div className="grid gap-10 md:grid-cols-[1.2fr_.8fr] md:items-center">
          <div><div className="mb-5 flex flex-wrap gap-2"><span className="rounded-full bg-cyan-400 px-4 py-1 text-xs font-extrabold text-slate-950">ISSUE 06</span><span className="rounded-full border border-white/25 px-4 py-1 text-xs font-semibold">November 2026</span></div><p className="text-sm font-bold tracking-[.24em] text-cyan-300">DSNEXT COMMUNITY BULLETIN</p><h1 className="mt-4 text-white text-5xl font-black leading-tight md:text-7xl">Inside <span className="text-cyan-300">DSNEXT</span></h1><p className="mt-5 max-w-xl text-lg leading-8 text-indigo-100">Artificial intelligence, science, cybersecurity, and culture: discover the stories and ideas that shaped November.</p><div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold"><span className="rounded-full bg-white/20 border border-white/30 px-4 py-2">🤖 AI & Technology</span><span className="rounded-full bg-white/20 border border-white/30 px-4 py-2">🔐 Cybersecurity</span><span className="rounded-full bg-white/20 border border-white/30 px-4 py-2">📚 Culture & Learning</span></div></div>
          <div className="relative overflow-hidden rounded-3xl border border-white/20 shadow-2xl"><img className="h-72 w-full object-cover md:h-96" src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1400&q=85" alt="Artificial intelligence concept illustration"/><div className="absolute inset-0 bg-gradient-to-t from-indigo-950/90 via-indigo-900/30 to-transparent"/><div className="absolute bottom-6 left-6"><p className="text-5xl font-black">06<span className="text-cyan-300">.</span></p><p className="text-sm font-semibold">November Edition</p></div></div>
        </div>
      </div>
    </section>
    <div className="container mx-auto max-w-6xl space-y-16 px-5 pt-14">
      <section className="rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-100 via-white to-cyan-100 p-8 shadow-lg"><Heading eyebrow="Editor's note" title="A November of Change" description="November felt remarkably short. While climate negotiations unfolded in Antalya, AI laboratories released new models in rapid succession. This edition focuses on what matters to our work: what the models bring, which vulnerabilities need patching, and what to watch tonight."/></section>
      <section className="rounded-3xl border-l-8 border-red-700 bg-gradient-to-r from-red-100 via-rose-50 to-white p-8 shadow-sm"><Heading eyebrow="November 10" title="In Remembrance of Mustafa Kemal Atatürk" description="On the anniversary of his passing, we remember the founder of the Republic of Türkiye with respect, gratitude and enduring affection."/></section>
      <section><Heading eyebrow="This month in focus" title="November Highlights"/><div className="grid gap-6 md:grid-cols-2">
        <article className="group overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-b from-white to-emerald-50 shadow-lg"><img src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&q=85" alt="Natural landscape" className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"/><div className="p-6"><h3 className="text-xl font-extrabold text-slate-900">COP31 Antalya: No Overall Agreement, but Concrete Decisions</h3><p className="mt-3 leading-7 text-slate-600">The November 9 climate conference lasted two weeks. The proposed Antalya Pact was not adopted, but delegates reached agreement on the Adaptation Fund, advanced climate finance work, extended the UAE Just Transition Work Programme by three years and established a process for sharing experience with 59 adaptation indicators. COP32 is planned for Addis Ababa.</p><div className="mt-4"><Source href="https://www.takvim.com.tr/guncel/2026/11/30/cop31-antalya-zirvesinde-iklim-icin-yeni-kararlar-alindi">Read more</Source></div></div></article>
        <article className="group overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-b from-white to-blue-50 shadow-lg"><img src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200&q=85" alt="Earth from space" className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"/><div className="p-6"><h3 className="text-xl font-extrabold text-slate-900">GEZGİN-1: Türkiye’s AI-Enabled Microsatellite</h3><p className="mt-3 leading-7 text-slate-600">Designed and manufactured by TÜBİTAK UZAY engineers, GEZGİN-1 is progressing toward launch. Its AI-assisted onboard image processing is designed to analyze imagery before data reaches the ground.</p><div className="mt-4"><Source href="https://www.gzt.com/teknoloji/turkiye-uzay-teknolojisinde-vites-buyuttu-yerli-ve-yapay-zekali-mikro-uydu-gezgin-1-geliyor-4275545">Read more</Source></div></div></article>
      </div></section>
      <section><Heading eyebrow="Sports" title="Türkiye’s Sporting Achievements"/><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["European Cadet Taekwondo","22 medals: 6 gold, 5 silver and 11 bronze. Türkiye won its third consecutive team title in Bucharest; the girls’ team also topped its standings."],["Abdullah Kayapınar","Two gold medals in the 49 kg category at the World Para Powerlifting Championships in Bahrain, with a European record of 180 kg. Çağdaş Kaya finished second."],["Para Taekwondo","Four gold, one silver and five bronze medals in South Korea, earning second place in the team standings."],["Süper Lig","Beşiktaş and Galatasaray drew 1–1 in their derby."]].map(([title,text],i)=><article key={title} className={`overflow-hidden rounded-2xl border shadow-md ${["bg-amber-50 border-amber-200","bg-rose-50 border-rose-200","bg-sky-50 border-sky-200","bg-emerald-50 border-emerald-200"][i]}`}><Photo id={["photo-1517438322307-e67111335449","photo-1534438327276-14e5300c3a48","photo-1517836357463-d25dfeac3438","photo-1574629810360-7efbbe195018"][i]} alt="Sports illustration"/><div className="p-5"><p className="mb-3 text-3xl font-black text-indigo-800">{["22 medals","2 gold","10 medals","1–1"][i]}</p><h3 className="font-bold text-slate-900">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{text}</p></div></article>)}</div><div className="mt-4 flex flex-wrap gap-4"><Source href="https://www.aa.com.tr/tr/spor/milli-sporcular-avrupa-yildizlar-tekvando-sampiyonasinda-8-madalya-daha-kazandi/4140840">Taekwondo report</Source><Source href="https://www.gundemsivas.com/spor/sivasli-milli-halterci-abdullah-kayapinar-dunya-sampiyonu/502548">Powerlifting report</Source></div></section>
      <section className="rounded-3xl bg-gradient-to-br from-indigo-950 via-violet-950 to-blue-950 p-8 text-white md:p-10"><Heading dark eyebrow="Cover story" title="Three Major AI Releases in Ten Days" description="November 9–18 brought new flagship models, lower prices and a stronger focus on agentic workflows."/><div className="grid gap-4 lg:grid-cols-3">{models.map(([company,title,date,detail,price,url],i)=><article key={company} className={`group overflow-hidden rounded-2xl border bg-gradient-to-br ${modelColors[i]}`}><Photo id={["photo-1677442136019-21780ecad995","photo-1620712943543-bcc4688e7485","photo-1518770660439-4636190af475"][i]} alt={`${company} technology illustration`}/><div className="p-5"><p className="text-sm font-bold text-cyan-300">{company} · {date}</p><h3 className="mt-2 text-xl font-bold text-white">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-200">{detail}</p><p className="mt-4 font-bold text-cyan-300">{price}</p><p className="text-xs text-slate-200">API input / output per million tokens</p><a href={url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-cyan-300 underline">Read source ↗</a></div></article>)}</div><h3 className="mt-8 text-xl font-bold text-white">What Does This Mean for Us?</h3><ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-200"><li>Revisit automation ideas as flagship model prices fall.</li><li>Keep models interchangeable in your architecture to reduce vendor dependency.</li><li>Benchmark models on your own workloads before migrating; vendor benchmarks are not a substitute for production tests.</li><li>Restricted-access tools such as Mythos 5.2 and GPT-6 Cyber illustrate the growing focus on defensive security.</li></ul></section>
      <section><Heading eyebrow="Security watch" title="November Cybersecurity Update" description="Two priority vulnerabilities and one additional item for your patching checklist."/><div className="grid gap-5 md:grid-cols-3">{cyber.map(([title,cve,detail,action,url],i)=><article key={cve} className={`group overflow-hidden rounded-3xl border shadow-md ${securityColors[i]}`}><Photo id={["photo-1558494949-ef010cbdcc31","photo-1544197150-b99a580bb7a8","photo-1510511459019-5dda7724fd87"][i]} alt="Cybersecurity infrastructure illustration"/><div className="p-6"><ShieldCheck className="text-blue-700" size={28}/><h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3><p className="mt-2 text-xs font-bold text-violet-700">{cve}</p><p className="mt-3 text-sm leading-6 text-slate-600">{detail}</p><div className="mt-4 rounded-xl bg-blue-50 p-4 text-sm text-blue-950"><strong>Recommended action</strong><p className="mt-2">{action}</p></div><div className="mt-4"><Source href={url}>Security advisory</Source></div></div></article>)}</div><p className="mt-3 text-xs text-slate-600">Confirm affected versions and remediation steps against official advisories before making production changes.</p></section>
      <section><Heading eyebrow="Learning corner" title="Keep Learning"/><div className="grid gap-5 md:grid-cols-3">{[[BookOpen,"Book of the Month","Thinking, Fast and Slow","Daniel Kahneman","Explore the two modes of thinking and learn when to trust intuition and when to slow down."],[Lightbulb,"TED Talk of the Month","Building a Psychologically Safe Workplace","Amy Edmondson","Discover why teams perform better when people feel safe admitting uncertainty and mistakes."],[GraduationCap,"Course of the Month","Introduction to Generative AI","Google Cloud Skills Boost","A beginner-friendly introduction to generative AI, how it works and where it can be applied."]].map(([Icon,label,title,author,text],i)=>{const LearningIcon=Icon as typeof BookOpen;return <article key={String(label)} className={`group overflow-hidden rounded-3xl border shadow-md ${learningColors[i]}`}><Photo id={["photo-1507842217343-583bb7270b66","photo-1528605248644-14dd04022da1","photo-1516321318423-f06f85e504b3"][i]} alt="Learning illustration"/><div className="p-7"><LearningIcon className="text-violet-700"/><p className="mt-4 text-xs font-bold uppercase text-violet-700">{String(label)}</p><h3 className="mt-2 text-xl font-bold text-slate-900">{String(title)}</h3><p className="mt-2 text-sm text-slate-500">{String(author)}</p><p className="mt-4 text-sm leading-6 text-slate-600">{String(text)}</p></div></article>})}</div></section>
      <section><Heading eyebrow="Entertainment" title="November Watchlist"/><div className="grid gap-5 md:grid-cols-2">{watch.map(({platform,items,url})=><article key={platform} className="group overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-b from-white to-violet-50 shadow-lg"><Photo id={platform === "Cinema" ? "photo-1489599849927-2ee91cede3ba" : "photo-1522869635100-9f4c5e86aa37"} alt={`${platform} illustration`}/><div className="p-6"><h3 className="text-xl font-bold text-slate-900">{platform}</h3><div className="mt-4 divide-y divide-slate-100">{items.map(([title,date,text])=><div key={title} className="py-3"><p className="font-semibold text-slate-900">{title} <span className="text-xs font-normal text-slate-500">· {date}</span></p><p className="mt-1 text-sm text-slate-600">{text}</p></div>)}</div><Source href={url}>Release listings</Source></div></article>)}</div><div className="mt-5 rounded-2xl bg-gradient-to-r from-fuchsia-100 via-violet-100 to-sky-100 p-6 text-slate-900"><h3 className="font-bold">Our Picks</h3><p className="mt-2 leading-7">Turkish production: Bir Başkadır · Cinema: The Hunger Games: Sunrise on the Reaping · Series: Black Doves · Weekend pick: Artakalan</p></div><p className="mt-3 text-xs text-slate-500">Release dates and availability may vary by region.</p></section>
      <section className="grid gap-5 md:grid-cols-2"><article className="group overflow-hidden rounded-3xl bg-amber-50 border border-amber-200 shadow-md"><Photo id="photo-1503177119275-0aa32b3a9368" alt="Ancient Egyptian architecture illustration"/><div className="p-8"><p className="text-xs font-bold uppercase tracking-widest text-amber-800">Did You Know?</p><h3 className="mt-3 text-2xl font-black text-slate-900">A Discovery That Began in November</h3><p className="mt-3 leading-7 text-slate-700">On November 4, 1922, Howard Carter’s team discovered a step in Egypt’s Valley of the Kings leading to Tutankhamun’s remarkably intact tomb. Its entrance was opened later that month, but documenting thousands of objects took around a decade.</p></div></article><article className="group overflow-hidden rounded-3xl bg-violet-100 border border-violet-200 shadow-md"><Photo id="photo-1503676260728-1c00da094a0b" alt="Education illustration"/><div className="p-8"><p className="text-xs font-bold uppercase tracking-widest text-violet-800">Quote of the Month</p><blockquote className="mt-4 text-xl font-bold leading-9 text-slate-900">“Teachers! The new generation will be your creation.”</blockquote><p className="mt-4 text-sm font-semibold text-slate-900">— Mustafa Kemal Atatürk</p><p className="mt-4 text-sm text-slate-700">On Teachers’ Day, November 24, we thank everyone who has taught us something.</p></div></article></section>
      <div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-7"><Link to="/community/issue-05" className="text-sm font-semibold text-violet-700 hover:underline">← Issue 05 · October</Link><Link to="/community" className="text-sm font-semibold text-blue-700 hover:underline">All community issues →</Link></div>
    </div>
  </main>;
};
export default IssueSixPage;
