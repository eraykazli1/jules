import AnimatedText from "@/components/ui/AnimatedText";
import PackageCard from "@/components/PackageCard";

const PackagesPage = () => {
  const packages = [
    {
      name: "Başlangıç Paketi",
      price: "₺1500",
      features: [
        "Modern Tasarım",
        "Mobil Uyumlu",
        "Temel SEO",
        "1 Revizyon",
      ],
    },
    {
      name: "Profesyonel Paket",
      price: "₺3000",
      features: [
        "Özelleştirilmiş Tasarım",
        "Gelişmiş Animasyonlar",
        "İçerik Yönetim Sistemi",
        "3 Revizyon",
      ],
    },
    {
      name: "Premium Paket",
      price: "₺5000",
      features: [
        "3D Animasyonlu Tasarım",
        "E-ticaret Entegrasyonu",
        "Gelişmiş SEO & Analitik",
        "Sınırsız Revizyon",
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <AnimatedText text="Paketlerimiz" className="!text-4xl !lg:text-3xl !md:text-2xl !sm:text-xl text-center" />
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {packages.map((pkg) => (
          <PackageCard key={pkg.name} name={pkg.name} price={pkg.price} features={pkg.features} />
        ))}
      </div>
    </div>
  );
};

export default PackagesPage;
