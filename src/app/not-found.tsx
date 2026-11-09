import Image from 'next/image'

export default function NotFound() {
  return (
    <Image
      src="/ImageNotFound.svg"
      width={500}
      height={500}
      alt="Picture of the author"
    />
  )
}
