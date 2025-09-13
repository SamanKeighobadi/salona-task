import { HeartIcon } from '@heroicons/react/24/solid';

const Footer = () => {
  return (
    <footer className="py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-center items-center">
        <p className="flex items-center text-sm sm:text-base">
          Created with
          <HeartIcon className="w-5 h-5 text-red-600 mx-1 animate-pulse" />
          by
          <a
            href="mailto:saman.keighobadi@gmail.com"
            className="ml-1 text-primary hover:text-primary-focus transition-colors"
          >
            saman.keighobadi@gmail.com
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;