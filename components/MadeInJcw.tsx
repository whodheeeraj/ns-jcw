import Image from 'next/image';
import { ArrowIcon } from '@/components/icons';

export function MadeInJcw() {
  return (
    <section className="relative h-[clamp(380px,58vh,620px)] w-full overflow-hidden bg-ink">
      <Image
        src="/img/made-in-jcw.jpg"
        alt="A yellow Shinkansen passing Mount Fuji"
        fill
        sizes="100vw"
        className="object-cover object-[50%_15%]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x relative flex h-full flex-col justify-end pb-9 sm:pb-12">
        <div className="flex items-center gap-3">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
          <p className="mono-label text-white/70">Made in JCW · Since 1947</p>
        </div>

        <h2 className="mt-4 text-[clamp(2.6rem,6.4vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-white">
          Made in JCW
        </h2>
        <p className="mt-4 max-w-[26ch] text-[clamp(1rem,1.9vw,1.5rem)] font-medium leading-[1.3] text-white/85">
          Japan&apos;s First Automobile
          <br />
          Washing Machine Manufacturer
        </p>

        <a
          href="#story"
          className="group mt-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/30 bg-white/5 px-5 py-2.5 text-[12.5px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-ink"
        >
          Our story since 1947
          <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
