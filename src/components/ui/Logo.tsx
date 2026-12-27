import Image from 'next/image';

type Props = { tone?: 'dark' | 'light'; className?: string; full?: boolean };

/** YARN mark (two linked loops) with wordmark. */
export function Logo({ tone = 'dark', className = '', full = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-[8px] ${tone === 'light' ? 'bg-paper' : 'bg-ink'}`}>
        <Image src={tone === 'light' ? '/images/mark-green.png' : '/images/mark-green.png'} alt="" width={46} height={24} className="h-3.5 w-auto" priority />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.3rem] font-semibold tracking-[-0.02em] ${tone === 'light' ? 'text-paper' : 'text-ink'}`}>YARN</span>
        {full && <span className={`mt-1 hidden text-[0.66rem] leading-tight xl:block ${tone === 'light' ? 'text-paper/60' : 'text-slate'}`}>Youth in Agroecology and Restoration Network</span>}
      </span>
    </span>
  );
}
