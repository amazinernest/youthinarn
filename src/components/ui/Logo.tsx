import Image from 'next/image';

type Props = { tone?: 'dark' | 'light'; className?: string; full?: boolean };

/** YARN mark (two linked loops) with wordmark. */
export function Logo({ tone = 'dark', className = '', full = true }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image src={tone === 'light' ? '/images/mark-white.png' : '/images/mark-green.png'} alt="" width={46} height={24} className="h-6 w-auto shrink-0" priority />
      <span className="flex flex-col leading-none">
        <span className="text-[1.05rem] font-semibold tracking-[0.14em]">YARN</span>
        {full && <span className={`mt-1 hidden text-[0.625rem] tracking-[0.02em] sm:block ${tone === 'light' ? 'text-white/65' : 'text-slate'}`}>Youth in Agroecology and Restoration Network</span>}
      </span>
    </span>
  );
}
