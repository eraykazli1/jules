import Reveal from "@/components/ui/Reveal";

const Services = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-3xl font-bold text-center text-white">Hizmetlerimiz</h2>
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Reveal>
            <div className="p-8 bg-gray-800 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-white">Web Tasarım</h3>
              <p className="mt-4 text-gray-300">
                Modern ve kullanıcı dostu web siteleri tasarlıyoruz.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="p-8 bg-gray-800 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-white">3D Animasyonlar</h3>
              <p className="mt-4 text-gray-300">
                Web sitenize hayat katacak 3D animasyonlar oluşturuyoruz.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="p-8 bg-gray-800 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-white">SEO Optimizasyonu</h3>
              <p className="mt-4 text-gray-300">
                Arama motorlarında üst sıralarda yer almanız için çalışıyoruz.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Services;
