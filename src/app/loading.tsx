

import Image from "next/image";

export default function Loading() {
  // return fallback UI when routing to another page while loading
  return (
    <Image
      src="/Loading.svg"
      width={500}
      height={500}
      alt="loading"
    />
  );
}