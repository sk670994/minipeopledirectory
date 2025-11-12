import React, { useState, useMemo } from "react";

const PEOPLE = [
  { id: "p1", name: "Alice Johnson", role: "Engineer", location: "Jaipur" },
  { id: "p2", name: "Ravi Sharma", role: "Designer", location: "Delhi" },
  { id: "p3", name: "Meera Kapoor", role: "PM", location: "Bengaluru" },
  { id: "p4", name: "Ishaan Mehta", role: "QA", location: "Pune" },
  { id: "p5", name: "Zoya Khan", role: "Engineer", location: "Gurugram" },
];

export default function App() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("name-asc");
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState({});

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let out = PEOPLE.filter((p) => p.name.toLowerCase().includes(q));
    const cmp = (a, b) => a.localeCompare(b);
    if (sort === "name-asc") out.sort((a, b) => cmp(a.name, b.name));
    else if (sort === "name-desc") out.sort((a, b) => cmp(b.name, a.name));
    else if (sort === "role") out.sort((a, b) => cmp(a.role, b.role));
    else if (sort === "location") out.sort((a, b) => cmp(a.location, b.location));
    return out;
  }, [query, sort]);

  const toggleFavorite = (id) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ display: "flex", gap: "1rem", padding: "1rem", flexWrap: "wrap" }}>
      {/* Left Section */}
      <div style={{ flex: "1 1 300px" }}>
       
        <label>
          Search:{" "}
          <input
            aria-label="Search by name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a name..."
          />
        </label>


        <select
          aria-label="Sort options"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          style={{ marginLeft: "1rem" }}
        >
          <option value="name-asc">Name (A→Z)</option>
          <option value="name-desc">Name (Z→A)</option>
          <option value="role">Role</option>
          <option value="location">Location</option>
        </select>

      
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            marginTop: "1rem",
            border: "1px solid #ccc",
            borderRadius: "6px",
            maxWidth: "300px",
          }}
        >
          {visible.length === 0 ? (
            <li style={{ padding: "1rem", textAlign: "center" }}>No results found.</li>
          ) : (
            visible.map((p) => (
              <li
                key={p.id}
                tabIndex={0}
                onClick={() => setSelected(p)}
                onKeyDown={(e) => e.key === "Enter" && setSelected(p)}
                style={{
                  padding: "0.5rem 1rem",
                  cursor: "pointer",
                  background: selected?.id === p.id ? "#dbeafe" : "transparent",
                  borderBottom: "1px solid #eee",
                }}
              >
                <div><strong>{p.name}</strong></div>
                <div style={{ fontSize: "0.9rem" }}>{p.role} — {p.location}</div>
              </li>
            ))
          )}
        </ul>
      </div>

      {selected && (
        <div
          style={{
            flex: "1 1 250px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            padding: "1rem",
          }}
        >
          <h3>Details</h3>
          <p><b>Name:</b> {selected.name}</p>
          <p><b>Role:</b> {selected.role}</p>
          <p><b>Location:</b> {selected.location}</p>
          <button onClick={() => toggleFavorite(selected.id)}>
            {favorites[selected.id] ? "★ Favorited" : "☆ Add to Favorites"}
          </button>
        </div>
      )}
    </div>
  );
}
