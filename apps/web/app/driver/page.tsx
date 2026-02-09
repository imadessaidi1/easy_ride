export default function DriverPage() {
  return (
    <div className="grid gap-6">
      <h2 className="text-2xl font-semibold">Driver Dashboard</h2>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center justify-between">
          <span>Statut</span>
          <button className="rounded-full bg-emerald-500 px-4 py-1 text-sm font-semibold text-black">
            Online
          </button>
        </div>
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h3 className="text-lg font-semibold">Offres</h3>
        <p className="text-slate-300">Aucune offre pour le moment.</p>
      </div>
    </div>
  );
}
