
import Image from 'next/image';

export default function TropCircle() {
  return (
      <div className="flex h-full w-full items-center justify-center">

        <Image
              src="/avatarlight.svg"
              width={80}
              height={80}
              className="md:block"
              alt="Tropical Landscaping Co Logo"
              priority
            />
    </div>
  );
}
