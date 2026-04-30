import ProfileHeader from "@/components/sections/ProfileHeader";
import SocialLinks from "@/components/sections/SocialLinks";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[url('/img/kai.webp')] bg-cover bg-top">
      <div className="absolute inset-0 bg-white/50 backdrop-blur-[20px]" />
      <main className="relative mx-auto mt-10 flex min-h-[calc(100vh-40px)] w-[90%] max-w-[500px] flex-col py-4 text-center">
        <ProfileHeader />
        <SocialLinks />
      </main>
    </div>
  );
}
