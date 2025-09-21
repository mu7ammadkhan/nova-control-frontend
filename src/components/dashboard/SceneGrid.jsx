export default function SceneGrid({ className = '' }) {
  const SCENES = [
    { id: 1, name: 'Movie Night', icon: 'fa-solid fa-film' },
    { id: 2, name: 'Work Focus', icon: 'fa-solid fa-briefcase' },
    { id: 3, name: 'Party', icon: 'fa-solid fa-martini-glass-citrus' },
    { id: 4, name: 'Sleep', icon: 'fa-solid fa-bed' },
  ];

  return (
    <div className={`card border-0 shadow-sm ${className}`}>
      <div className="card-header bg-body fw-semibold">
        <i className="fa-solid fa-wand-magic-sparkles me-2"></i> Scenes
      </div>
      <div className="card-body">
        <div className="row g-2">
          {SCENES.map(s => (
            <div key={s.id} className="col-6">
              <button className="btn btn-outline-primary w-100 py-3 rounded-3">
                <i className={`${s.icon} me-2`}></i>{s.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
