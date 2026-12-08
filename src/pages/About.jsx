import { Link } from 'react-router-dom'
import {
  Clapperboard,
  Film,
  Search,
  Heart,
  Bookmark,
  SlidersHorizontal,
  Code2,
  Database,
  Layers,
  Monitor,
  ExternalLink,
  Sparkles,
  ArrowRight,
  UserRound,
} from 'lucide-react'

const features = [
  {
    icon: Search,
    title: 'Discover Movies',
    description:
      'Explore trending, popular, upcoming and top-rated movies from around the world.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Smart Discovery',
    description:
      'Search for movies and filter by genre, release year and rating to find your next favourite.',
  },
  {
    icon: Heart,
    title: 'Your Favourites',
    description:
      'Save the movies you love and easily access your personal collection whenever you want.',
  },
  {
    icon: Bookmark,
    title: 'Watchlist',
    description:
      'Keep track of movies you want to watch and never lose track of your next movie night.',
  },
]

const technologies = [
  { name: 'React', icon: Layers },
  { name: 'JavaScript', icon: Code2 },
  { name: 'Tailwind CSS', icon: Monitor },
  { name: 'TMDB API', icon: Database },
  { name: 'React Router', icon: Layers },
  { name: 'Lucide Icons', icon: Sparkles },
]

function About() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/40 via-transparent to-purple-950/30" />

        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-red-600/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-400">
              <Sparkles size={16} />
              About CineScope
            </div>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-7xl">
              Discover Movies.
              <span className="block text-red-500">
                Experience Stories.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-400">
              CineScope is a modern movie discovery application designed to
              help movie lovers explore films, discover new stories and keep
              track of what they want to watch.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/discover"
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold transition hover:bg-red-700"
              >
                Explore Movies
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/"
                className="rounded-lg border border-white/20 px-6 py-3 font-semibold transition hover:bg-white/10"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
            Our Story
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            What is CineScope?
          </h2>

          <p className="mt-6 leading-8 text-gray-400">
            CineScope brings movie discovery into one simple and enjoyable
            experience. Whether you are looking for the latest releases,
            exploring popular films or searching for something new, CineScope
            helps you find movies worth watching.
          </p>

          <p className="mt-5 leading-8 text-gray-400">
            The application uses The Movie Database (TMDB) API to retrieve
            movie information, ratings, posters, trailers and other details.
            Your favourites and watchlist are saved locally in your browser.
          </p>
        </div>

        <div className="relative">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-red-950/60 to-zinc-900 p-10">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-red-600/20 text-red-500">
              <Clapperboard size={42} />
            </div>

            <h3 className="mt-8 text-2xl font-bold">
              More Than Just Movies
            </h3>

            <p className="mt-4 leading-7 text-gray-400">
              A movie discovery experience built with modern frontend
              technologies, thoughtful design and a passion for cinema.
            </p>

            <div className="mt-8 flex items-center gap-3 text-sm text-gray-400">
              <Film size={18} className="text-red-500" />
              Discover your next favourite story.
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="border-y border-white/10 bg-zinc-900/50">
        <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
            Our Mission
          </p>

          <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
            Making movie discovery simple, enjoyable and accessible.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            Our goal is to create a convenient place where movie enthusiasts
            can explore films, learn about them and organise their personal
            watchlists.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
            What You Can Do
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            CineScope Features
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Everything you need to explore movies and organise your viewing
            experience.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-white/10 bg-zinc-900 p-6 transition hover:-translate-y-1 hover:border-red-500/40"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-red-500/10 text-red-500">
                  <Icon size={24} />
                </div>

                <h3 className="text-lg font-bold">{feature.title}</h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Technology Section */}
      <section className="border-y border-white/10 bg-zinc-900/50">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
              Built With
            </p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              Technologies Behind CineScope
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-400">
              Built using modern frontend technologies and external movie data
              services.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {technologies.map((technology) => {
              const Icon = technology.icon

              return (
                <div
                  key={technology.name}
                  className="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-zinc-900 p-6 text-center transition hover:border-red-500/40"
                >
                  <Icon size={30} className="text-red-500" />

                  <span className="text-sm font-semibold text-gray-300">
                    {technology.name}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Developer Section */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900 to-red-950/30 p-8 text-center sm:p-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10 text-red-500">
            <UserRound size={38} />
          </div>

          <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
            Meet the Developer
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            Binod Regmi
          </h2>

          <p className="mt-2 text-gray-400">
            Frontend Developer
          </p>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-400">
            Hi, I'm Binod. I'm a frontend developer passionate about building
            modern, responsive and user-friendly web applications. CineScope
            is one of my projects, built to demonstrate my skills in React,
            JavaScript, API integration and modern UI development.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="https://github.com/regmibinod"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 font-semibold transition hover:bg-white/10"
            >
              <Code2 size={17} />
              GitHub
              <ExternalLink size={15} />
            </a>

            <a
              href="https://regmibinod.github.io/portfolio/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 font-semibold transition hover:bg-red-700"
            >
              My Portfolio
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-white/10 bg-zinc-900/50">
        <div className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8">
          <h2 className="text-3xl font-bold">
            Ready to discover your next movie?
          </h2>

          <p className="mt-4 text-gray-400">
            Explore thousands of movies and find your next favourite.
          </p>

          <Link
            to="/discover"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold transition hover:bg-red-700"
          >
            Start Discovering
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About