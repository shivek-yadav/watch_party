import {
  ArrowRight,
  Play,
  Users,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import WatchPartyScene from "../components/WatchPartyScene";

function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(124,58,237,0.22),transparent_45%)]" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT - Hero Content */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/10 text-purple-300 text-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />

                Watch together. Anywhere.
              </div>

              {/* Heading */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Watch YouTube
                <span className="block text-purple-500">
                  Together.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-6 max-w-xl text-lg text-white/60 leading-relaxed">
                Create a watch party, invite your friends, and enjoy
                YouTube videos together in real-time. Everyone stays
                perfectly synchronized.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/create-room">
                  <Button className="flex items-center gap-2">
                    Create Room
                    <ArrowRight size={18} />
                  </Button>
                </Link>

                <Link to="/join-room">
                  <Button
                    variant="secondary"
                    className="flex items-center gap-2"
                  >
                    Join Room
                  </Button>
                </Link>
              </div>

              {/* Small features */}
              <div className="flex flex-wrap items-center gap-6 mt-8 text-sm text-white/40">
                <span className="flex items-center gap-2">
                  <Zap size={16} />
                  Real-time sync
                </span>

                <span className="flex items-center gap-2">
                  <Users size={16} />
                  Multiple viewers
                </span>

                <span className="flex items-center gap-2">
                  <ShieldCheck size={16} />
                  Role control
                </span>
              </div>
            </div>

            {/* RIGHT - Three.js Hero */}
            <div className="relative">
              <div className="absolute inset-0 bg-purple-600/20 blur-3xl rounded-full" />

              <div className="relative">
                <WatchPartyScene />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section
        id="features"
        className="relative max-w-7xl mx-auto px-6 py-24"
      >
        <div className="absolute left-1/2 top-20 -translate-x-1/2 w-96 h-96 bg-purple-600/10 blur-3xl rounded-full pointer-events-none" />

        <div className="relative">
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-purple-400 text-sm font-medium mb-3">
              FEATURES
            </p>

            <h2 className="text-3xl md:text-4xl font-bold">
              Everything you need to watch together
            </h2>

            <p className="mt-4 text-white/50">
              A simple watch party experience built for friends,
              teams, and communities.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6">

            {/* Feature 1 */}
            <Card className="p-6 transition duration-300 hover:-translate-y-2 hover:border-purple-500/30 hover:bg-white/[0.07]">
              <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-5">
                <Zap size={22} />
              </div>

              <h3 className="text-xl font-semibold mb-3">
                Real-time Sync
              </h3>

              <p className="text-white/50 leading-relaxed">
                Play, pause, seek, and change videos while everyone
                stays synchronized.
              </p>
            </Card>

            {/* Feature 2 */}
            <Card className="p-6 transition duration-300 hover:-translate-y-2 hover:border-purple-500/30 hover:bg-white/[0.07]">
              <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-5">
                <Users size={22} />
              </div>

              <h3 className="text-xl font-semibold mb-3">
                Watch Together
              </h3>

              <p className="text-white/50 leading-relaxed">
                Create a room and invite multiple people using a
                simple room link or code.
              </p>
            </Card>

            {/* Feature 3 */}
            <Card className="p-6 transition duration-300 hover:-translate-y-2 hover:border-purple-500/30 hover:bg-white/[0.07]">
              <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-5">
                <ShieldCheck size={22} />
              </div>

              <h3 className="text-xl font-semibold mb-3">
                Role Control
              </h3>

              <p className="text-white/50 leading-relaxed">
                Hosts can manage participants and give moderators
                playback permissions.
              </p>
            </Card>

          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section
        id="how-it-works"
        className="relative border-y border-white/10 bg-white/[0.02]"
      >
        <div className="max-w-7xl mx-auto px-6 py-24">

          {/* Heading */}
          <div className="text-center mb-14">
            <p className="text-purple-400 text-sm font-medium mb-3">
              HOW IT WORKS
            </p>

            <h2 className="text-3xl md:text-4xl font-bold">
              Start watching in three steps
            </h2>

            <p className="mt-4 text-white/50">
              Getting started takes only a few seconds.
            </p>
          </div>

          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-8">

            {/* Step 1 */}
            <div className="relative text-center group">
              <div className="text-6xl font-bold text-purple-500/20 group-hover:text-purple-500/40 transition mb-4">
                01
              </div>

              <h3 className="text-xl font-semibold mb-2">
                Create a room
              </h3>

              <p className="text-white/50 max-w-sm mx-auto">
                Create your watch party and automatically become
                the host.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative text-center group">
              <div className="text-6xl font-bold text-purple-500/20 group-hover:text-purple-500/40 transition mb-4">
                02
              </div>

              <h3 className="text-xl font-semibold mb-2">
                Invite friends
              </h3>

              <p className="text-white/50 max-w-sm mx-auto">
                Share your unique room link or room code with
                your friends.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative text-center group">
              <div className="text-6xl font-bold text-purple-500/20 group-hover:text-purple-500/40 transition mb-4">
                03
              </div>

              <h3 className="text-xl font-semibold mb-2">
                Watch together
              </h3>

              <p className="text-white/50 max-w-sm mx-auto">
                Choose a YouTube video and enjoy it together in
                real-time.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative max-w-4xl mx-auto px-6 py-28 text-center">

        <div className="absolute inset-0 bg-purple-600/10 blur-3xl rounded-full pointer-events-none" />

        <div className="relative">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-6">
            <Play size={24} fill="currentColor" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to watch together?
          </h2>

          <p className="mt-5 text-white/50 text-lg">
            Create a room and invite your friends in seconds.
          </p>

          <Link to="/create-room">
            <Button className="mt-8 inline-flex items-center gap-2">
              Create Your Room
              <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-purple-600 flex items-center justify-center">
              <Play size={14} fill="currentColor" />
            </div>

            <span className="font-semibold">
              Watch<span className="text-purple-500">
                Party
              </span>
            </span>
          </div>

          <p className="text-sm text-white/30">
            Watch YouTube together in real-time.
          </p>

          <p className="text-sm text-white/30">
            © 2026 WatchParty
          </p>

        </div>
      </footer>
    </div>
  );
}

export default Home;
