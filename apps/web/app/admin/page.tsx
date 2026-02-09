export default function AdminPage() {
  return (
    <div className="grid gap-6">
      <h2 className="text-2xl font-semibold">Admin</h2>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h3 className="text-lg font-semibold">Users</h3>
        <p className="text-slate-300">Liste des utilisateurs (lecture seule).</p>
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h3 className="text-lg font-semibold">Rides</h3>
        <p className="text-slate-300">Liste des courses.</p>
      </div>
    </div>
  );
}
