const Footer = () => {
  return (
    <footer className="bg-background/80 backdrop-blur-sm py-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Kaliversee.store. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
