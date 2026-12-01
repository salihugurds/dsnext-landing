import React from "react";
import { Link } from "react-router-dom";
import Section from "../../components/shared/Section";

interface CommunityItem {
  id: string;
  title: string;
  description: string;
  category: string;
}

const communityItems: CommunityItem[] = [
  {
    id: "1",
    title: "What Happened This Month?",
    description:
      "A light monthly roundup covering culture, technology, entertainment, learning, and inspiring highlights from around the world.",
    category: "Monthly Highlights",
  },
  {
    id: "2",
    title: "Watchlist of the Month",
    description:
      "Recommended movies, series, documentaries, and digital content selected for teams who enjoy discovering new stories.",
    category: "Watchlist",
  },
  {
    id: "3",
    title: "Learning Corner",
    description:
      "Books, talks, courses, and personal development recommendations to support continuous learning and growth.",
    category: "Self Development",
  },
  {
    id: "4",
    title: "Fun & Interactive",
    description:
      "Mini quizzes, puzzles, games, and community activities designed to make the month more enjoyable.",
    category: "Community",
  },
];

const issues = [
  {
    "id": "06",
    "image": "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "topic": "AI Models, Climate & Cybersecurity",
    "date": "November 2026",
    "title": "Explore the November 2026 edition",
    "description": "Explore November’s AI model releases, climate negotiations, cybersecurity updates, learning recommendations and cultural highlights."
  },
  {
    "id": "05",
    "image": "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "topic": "Technology, AI & Community",
    "date": "October 2026",
    "title": "Explore the October 2026 edition",
    "description": "Discover the latest in technology, AI and cybersecurity, alongside community highlights, learning recommendations and inspiration for the month."
  },
  {
    "id": "04",
    "image": "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "topic": "AI Agents, Developers & Digital Trust",
    "date": "September 2026",
    "title": "Explore the September 2026 edition",
    "description": "Meet the new generation of AI agents, discover Türkiye's AI adoption trends, explore developer tools, and learn eight practical rules for agent governance."
  },
  {
    "id": "03",
    "image": "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1400&auto=format&fit=crop",
    "topic": "AI Agents, Zero Trust & Cybersecurity",
    "date": "August 2026",
    "title": "Explore the August 2026 edition",
    "description": "Explore AI agents, Zero Trust, cybersecurity, AI infrastructure, agent identity, governance, practical security guidance, and this month’s learning recommendations."
  },
  {
    "id": "02",
    "image": "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1400&auto=format&fit=crop",
    "topic": "Cybersecurity, Technology & Community",
    "date": "July 2026",
    "title": "Explore the July 2026 edition",
    "description": "Read about the Ankara NATO Summit, Türkiye’s VNL victory, cybersecurity developments, AI-powered threats, learning recommendations, and July’s entertainment highlights."
  },
  {
    "id": "01",
    "image": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
    "topic": "Culture, Technology & Inspiration",
    "date": "June 2026",
    "title": "Read the first DSNEXT Community issue",
    "description": "Explore monthly highlights, AI trends, learning recommendations, entertainment picks, and community inspiration in our first edition."
  }
];

const CommunityPage: React.FC = () => {
  return (
    <div className="bg-gray-50">
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 text-white pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1 rounded-full bg-white/15 text-blue-100 text-sm font-semibold mb-5">
              DSNEXT Community
            </span>

            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Inside DSNEXT
            </h1>

            <p className="text-xl text-blue-100">
              A monthly community space for culture, learning, entertainment,
              productivity, and team inspiration.
            </p>
          </div>
        </div>
      </div>

      <Section spacing="lg">
        <div className="max-w-6xl mx-auto">
   <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 via-purple-900 to-blue-700 p-10 md:p-14 mb-14 text-white shadow-2xl">

  <div className="absolute right-0 top-0 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

  <span className="inline-block px-4 py-2 rounded-full bg-white/15 text-sm font-semibold mb-6">
    🌍 COMMUNITY
  </span>

  <div className="max-w-4xl">
    <h2 className="text-5xl md:text-6xl font-black mb-5">
      Inside DSNEXT
    </h2>

    <p className="text-xl text-blue-100 leading-8 max-w-3xl">
      More than technology.
      A place where learning, creativity, culture,
      entertainment and inspiration come together.
    </p>
  </div>
<div className="mt-10 flex flex-wrap gap-4">
  <span className="px-5 py-3 rounded-full bg-white/10 border border-white/20 text-blue-100">
    📚 Learning
  </span>

  <span className="px-5 py-3 rounded-full bg-white/10 border border-white/20 text-blue-100">
    🎬 Entertainment
  </span>

  <span className="px-5 py-3 rounded-full bg-white/10 border border-white/20 text-blue-100">
    💡 Inspiration
  </span>

  <span className="px-5 py-3 rounded-full bg-white/10 border border-white/20 text-blue-100">
    🤖 Technology
  </span>
</div>
</div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {communityItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-7 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold mb-4">
                  {item.category}
                </span>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-600 leading-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
{/* Community Issues */}
          <div className="mt-14 space-y-10">
            {issues.map((issue, index) => (
              <article key={issue.id} className="grid overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl md:grid-cols-[1fr_1.2fr]">
                <div className="relative min-h-[280px]">
                  <img src={issue.image} alt={`DSNEXT Community Issue ${issue.id}`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-purple-950/75 to-blue-800/55" />
                  <div className="relative z-10 flex min-h-[280px] flex-col justify-end p-8 text-white">
                    <span className={`mb-4 w-fit rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-wider text-slate-950 ${index === 0 ? "bg-cyan-300" : "bg-cyan-200"}`}>
                      {index === 0 ? "Latest Issue" : "Previous Issue"}
                    </span>
                    <h2 className="text-4xl font-black">Issue {issue.id}</h2>
                    <p className="mt-2 text-cyan-100">{issue.topic}</p>
                    <p className="mt-4 text-sm font-semibold text-white/80">{issue.date}</p>
                  </div>
                </div>
                <div className="flex flex-col justify-center p-8 md:p-10">
                  <span className="text-sm font-bold uppercase tracking-widest text-blue-700">DSNEXT Community Bulletin</span>
                  <h2 className="mt-4 text-3xl font-black text-gray-900 md:text-4xl">{issue.title}</h2>
                  <p className="mt-5 text-lg leading-8 text-gray-600">{issue.description}</p>
                  <Link to={`/community/issue-${issue.id}`} className="mt-8 inline-flex w-fit items-center justify-center rounded-xl bg-purple-700 px-7 py-4 font-bold text-white shadow-lg transition-colors hover:bg-purple-800">Read Issue {issue.id} →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
};

export default CommunityPage;