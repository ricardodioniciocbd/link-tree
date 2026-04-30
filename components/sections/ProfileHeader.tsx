import Image from "next/image";

export default function ProfileHeader() {
  return (
    <section className="mb-5 text-center">
      <Image
        src="/img/nagii.jpg"
        alt="Foto de Ricardo Dionicio"
        width={100}
        height={100}
        priority
        className="mx-auto mb-3 aspect-square rounded-full object-cover"
      />
      <h1 className="mb-1 text-2xl font-bold text-black">Ricardo Dionicio</h1>
      <p className="text-sm text-black">Computer Systems Engineering Student</p>
    </section>
  );
}
