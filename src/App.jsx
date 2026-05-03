import { useState, useEffect } from "react";

const API_URL = "https://api.freeapi.app/api/v1/public/randomusers";

const flagEmoji = (nat) => {
  const flags = {
    NZ: "🇳🇿",
    IN: "🇮🇳",
    RS: "🇷🇸",
    NL: "🇳🇱",
    CH: "🇨🇭",
    AU: "🇦🇺",
    UA: "🇺🇦",
    ES: "🇪🇸",
    IR: "🇮🇷",
    US: "🇺🇸",
    GB: "🇬🇧",
    CA: "🇨🇦",
    DE: "🇩🇪",
    FR: "🇫🇷",
  };
  return flags[nat] || "🌍";
};

const genderColor = (gender) =>
  gender === "male" ? "bg-blue-100 text-blue-700" : "bg-pink-100 text-pink-700";

function UserCard({ user }) {
  const [flipped, setFlipped] = useState(false);
  const { name, picture, email, phone, dob, location, gender, nat, login } =
    user;
  const fullName = `${name.title} ${name.first} ${name.last}`;
  const city = `${location.city}, ${location.country}`;
  const age = dob.age;
  const username = login.username;

  return (
    <div
      className="cursor-pointer"
      style={{ perspective: "1000px" }}
      onClick={() => setFlipped((f) => !f)}
    >
      <div
        className="relative w-full transition-transform duration-500"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          height: "340px",
        }}
      >
        <div
          className="absolute inset-0 rounded-2xl bg-white border border-gray-100 shadow-md overflow-hidden flex flex-col"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div
            className={`h-20 w-full ${gender === "male" ? "bg-linear-to-r from-blue-500 to-indigo-500" : "bg-linear-to-r from-pink-400 to-rose-400"}`}
          />
          <div className="flex justify-center -mt-10">
            <img
              src={picture.large}
              alt={fullName}
              className="w-20 h-20 rounded-full border-4 border-white shadow object-cover"
            />
          </div>
          <div className="flex flex-col items-center px-4 pt-2 pb-4 flex-1">
            <h2 className="text-base font-semibold text-gray-800 text-center leading-tight">
              {fullName}
            </h2>
            <p className="text-xs text-gray-400 mb-3">@{username}</p>
            <div className="flex gap-2 mb-3 flex-wrap justify-center">
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${genderColor(gender)}`}
              >
                {gender}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-medium">
                {flagEmoji(nat)} {nat}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 font-medium">
                {age} yrs
              </span>
            </div>
            <div className="w-full space-y-1.5 mt-auto">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <svg
                  className="w-3.5 h-3.5 shrink-0 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="truncate">{city}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <svg
                  className="w-3.5 h-3.5 shrink-0 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span className="truncate">{email}</span>
              </div>
            </div>
          </div>
          <p className="text-center text-gray-300 text-xs pb-2">
            click to flip
          </p>
        </div>

        <div
          className="absolute inset-0 rounded-2xl bg-white border border-gray-100 shadow-md overflow-hidden flex flex-col p-5 gap-3"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="flex items-center gap-3">
            <img
              src={picture.medium}
              alt={fullName}
              className="w-12 h-12 rounded-full border-2 border-gray-200 object-cover"
            />
            <div>
              <p className="font-semibold text-gray-800 text-sm">{fullName}</p>
              <p className="text-xs text-gray-400">@{username}</p>
            </div>
          </div>
          <hr className="border-gray-100" />
          <div className="space-y-2.5 text-sm text-gray-600 flex-1">
            <Row icon="📞" label="Phone" value={phone} />
            <Row icon="🏙️" label="City" value={location.city} />
            <Row
              icon="🌏"
              label="Region"
              value={`${location.state}, ${location.country}`}
            />
            <Row icon="📮" label="Postcode" value={String(location.postcode)} />
            <Row
              icon="🕐"
              label="Timezone"
              value={location.timezone.description}
            />
            <Row
              icon="🎂"
              label="Birthday"
              value={new Date(dob.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            />
          </div>
          <p className="text-center text-gray-300 text-xs">
            click to flip back
          </p>
        </div>
      </div>
    </div>
  );
}

function Row({ icon, label, value }) {
  return (
    <div className="flex gap-2 items-start">
      <span className="text-sm w-5 shrink-0">{icon}</span>
      <div className="min-w-0">
        <span className="text-gray-400 text-xs uppercase tracking-wide block">
          {label}
        </span>
        <span className="text-gray-700 text-xs leading-snug block truncate">
          {value}
        </span>
      </div>
    </div>
  );
}

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const fetchUsers = async (p) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}?page=${p}&limit=10`);
      const json = await res.json();
      setUsers(json.data.data);
      setTotalPages(json.data.totalPages);
    } catch (e) {
      setError("Failed to fetch users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(page);
  }, [page]);

  const filtered = users.filter((u) => {
    const matchGender = filter === "all" || u.gender === filter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      `${u.name.first} ${u.name.last}`.toLowerCase().includes(q) ||
      u.location.country.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q);
    return matchGender && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">
              Random Users
            </h1>
            <p className="text-xs text-gray-400">
              Page {page} of {totalPages} · {users.length} users loaded
            </p>
          </div>
          <div className="flex flex-wrap gap-2 items-center w-full sm:w-auto">
            <input
              type="text"
              placeholder="Search name, country, email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-gray-50 w-56"
            />
            {["all", "male", "female"].map((g) => (
              <button
                key={g}
                onClick={() => setFilter(g)}
                className={`text-xs px-3 py-1.5 rounded-lg font-medium capitalize transition ${
                  filter === g
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {error && (
          <div className="text-center text-red-500 py-12 text-sm">{error}</div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white border border-gray-100 shadow-sm animate-pulse"
                style={{ height: 340 }}
              >
                <div className="h-20 bg-gray-200 rounded-t-2xl" />
                <div className="flex justify-center -mt-10 mb-3">
                  <div className="w-20 h-20 rounded-full bg-gray-200 border-4 border-white" />
                </div>
                <div className="px-4 space-y-2">
                  <div className="h-3 bg-gray-200 rounded w-3/4 mx-auto" />
                  <div className="h-2 bg-gray-100 rounded w-1/2 mx-auto" />
                  <div className="flex gap-1 justify-center">
                    <div className="h-5 w-12 bg-gray-100 rounded-full" />
                    <div className="h-5 w-10 bg-gray-100 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center text-gray-400 py-16 text-sm">
            No users match your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}

        {!loading && (
          <div className="flex justify-center items-center gap-3 mt-10">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              ← Prev
            </button>
            <span className="text-sm text-gray-500">
              Page <span className="font-semibold text-gray-700">{page}</span> /{" "}
              {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              Next →
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
