// Oyun verisi yüklenirken gösterilir. İlk HTML'de de yer aldığı için sayfanın
// ne olduğu JavaScript çalışmadan da anlaşılır.
export default function GameLoading({ title, description, label }: { title: string; description: string; label: string }) {
  return (
    <div className="max-w-md mx-auto h-screen flex flex-col items-center justify-center p-6 text-white bg-slate-950 text-center">
      <h1 className="font-bebas text-3xl text-red-600 leading-none mb-3">{title}</h1>
      <p className="text-slate-400 text-sm leading-relaxed mb-8">{description}</p>
      <div className="w-10 h-10 border-b-2 border-red-600 rounded-full mb-4 animate-spin" aria-hidden="true" />
      <p className="text-slate-500 text-sm">{label}</p>
    </div>
  );
}
