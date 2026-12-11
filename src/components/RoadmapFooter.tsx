import { ROADMAP_ITEMS } from '../data/lefcs';

export function RoadmapFooter() {
  return (
    <>
      <section id="roadmap" className="border-b border-[#27272e] bg-[#0d0d11] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-[#f4f4f5] sm:text-3xl">Roadmap del proyecto</h2>
            <p className="mt-2 max-w-[65ch] text-sm text-[#a1a1aa] sm:text-base">
              L-EFCS ya es funcional como MVP diario. Estas son las siguientes áreas de desarrollo
              activo.
            </p>
          </div>

          <div className="mt-8 divide-y divide-[#27272e] rounded-2xl border border-[#27272e] bg-[#18181b]">
            {ROADMAP_ITEMS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="text-sm font-semibold text-[#f4f4f5]">{item.title}</h3>
                  <p className="mt-1 text-xs text-[#a1a1aa] sm:text-sm">{item.detail}</p>
                </div>
                <span className="w-fit shrink-0 rounded-full border border-[#3a3a44] bg-[#0d0d11] px-3 py-1 font-mono text-xs text-[#a1a1aa]">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#09090b] py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 text-xs text-[#a1a1aa] sm:flex-row sm:items-center sm:px-6">
          <div className="space-y-1">
            <p className="font-medium text-[#f4f4f5]">
              L-EFCS · Editor nativo para Linux del M-VAVE MK-300
            </p>
            <p>
              Licencia MIT · Desarrollado por Aaron Salinas · Protocolo y catálogo derivados de{' '}
              <span className="font-mono text-[#f4f4f5]">jpfaria/mvave</span> (MIT).
            </p>
          </div>
          <p className="max-w-md sm:text-right">
            M-VAVE, MK-300 y M-EFCS son marcas de sus respectivos dueños. Proyecto independiente sin
            afiliación ni respaldo de M-VAVE.
          </p>
        </div>
      </footer>
    </>
  );
}
