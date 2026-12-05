import { cn } from '../../legacy/app.js'

export function Tuile3D({ image, teinte = 'hsl(var(--primary))', className, imgClassName }) {
  return (
    <span className={cn('relative isolate flex shrink-0 items-center justify-center overflow-hidden', className)} style={{ backgroundColor: teinte }}>
      <img
        src={`/3d/${image}.webp`}
        alt=""
        draggable={false}
        className={cn(
          'pointer-events-none w-3/4 select-none opacity-95 mix-blend-luminosity drop-shadow-[0_14px_18px_rgba(0,0,0,0.28)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
          imgClassName,
        )}
      />
    </span>
  )
}
