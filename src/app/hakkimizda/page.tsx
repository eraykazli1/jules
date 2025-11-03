import AnimatedText from "@/components/ui/AnimatedText";

const AboutPage = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <AnimatedText text="Hakkımızda" className="!text-4xl !lg:text-3xl !md:text-2xl !sm:text-xl text-center" />
      <div className="mt-12 text-lg text-gray-300">
        <p>
          Kaliversee.store olarak, web tasarımı ve geliştirme alanında yenilikçi çözümler sunuyoruz. Misyonumuz, markanızın dijital dünyada öne çıkmasını sağlayacak estetik ve fonksiyonel web siteleri oluşturmaktır.
        </p>
        <p className="mt-4">
          Ekibimiz, her biri kendi alanında uzman, tutkulu ve yaratıcı profesyonellerden oluşmaktadır. Müşteri memnuniyetini en üst düzeyde tutarak, projelerinizi zamanında ve beklentilerinizin ötesinde bir kalitede teslim etmeyi taahhüt ediyoruz.
        </p>
        <p className="mt-4">
          Awwwards kalitesinde tasarımlar ve en son teknolojileri kullanarak, size sadece bir web sitesi değil, aynı zamanda güçlü bir dijital kimlik sunuyoruz.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
