
import Image from "next/image";

export default function HeroImage() {
  return (
    <div className="relative flex w-full items-center justify-center py-2 sm:py-4 lg:py-0">
      <div className="relative w-full max-w-[420px] sm:max-w-[520px] lg:max-w-[560px] 2xl:max-w-[650px]">

        <Image
          src="/images/hero/hero-3d.png"
          alt="નિશાળ પર બાળકો સાથે મળીને શીખતા અને રમતા વિદ્યાર્થીઓ"
          width={912}
          height={855}
          priority
          sizes="(max-width: 639px) 92vw, (max-width: 1023px) 75vw, (max-width: 1535px) 45vw, 650px"
          className="h-auto w-full object-contain"
        />

      </div>
    </div>
  );
}
