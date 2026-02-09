export default function CustomerPage() {
  return (
    <div className="grid gap-6">
      <h2 className="text-2xl font-semibold">Client - Demande de course</h2>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="grid gap-4">
          <input className="rounded-lg border border-slate-700 bg-slate-950 p-3" placeholder="Pickup" />
          <input className="rounded-lg border border-slate-700 bg-slate-950 p-3" placeholder="Dropoff" />
          <button className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-black">
            Request ride
          </button>
        </div>
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h3 className="text-lg font-semibold">Statut</h3>
        <p className="text-slate-300">En attente d'un chauffeur...</p>
      </div>
    </div>
  );
}
