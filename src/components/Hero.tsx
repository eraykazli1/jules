import AnimatedText from "@/components/ui/AnimatedText";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center text-center bg-background p-4">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="z-10 flex flex-col items-center">
        <AnimatedText text="Awwwards Kalitesinde 3D Animasyonlu Web Siteleri" className="!text-6xl !lg:text-5xl !md:text-4xl !sm:text-3xl" />
        <p className="my-4 text-base font-medium text-gray-300 md:text-lg max-w-2xl">
          Web sitenizi modern tasarım ve akıcı animasyonlarla bir üst seviyeye taşıyoruz.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row justify-center">
          <Link
            href="/paketler"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary/90"
          >
            Paketleri İncele
          </Link>
          <Link
            href="/iletisim"
            className="mt-4 sm:mt-0 sm:ml-4 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-gray-700 hover:bg-gray-600"
          >
            İletişime Geç
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
