import ProfileHeader from "@/components/sections/ProfileHeader";
import SocialLinks from "@/components/sections/SocialLinks";
import { ThemeTogglerButton } from "@/components/animate-ui/components/buttons/theme-toggler";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[url('/img/kai.webp')] bg-cover bg-top text-black transition-colors duration-500 dark:text-white">
      <div className="absolute inset-0 bg-white/55 backdrop-blur-[20px] transition-colors duration-500 dark:bg-slate-950/75" />

      <div className="fixed right-4 top-4 z-20">
        <ThemeTogglerButton
          aria-label="Cambiar entre modo claro y modo oscuro"
          className="rounded-full border-2 border-black bg-white/80 text-black shadow-[3px_3px_0_0_black] backdrop-blur-md hover:bg-white dark:border-white/70 dark:bg-black/60 dark:text-white dark:shadow-[3px_3px_0_0_rgba(255,255,255,0.45)] dark:hover:bg-zinc-900"
          modes={["light", "dark"]}
          size="default"
          variant="outline"
        />
      </div>

      <main className="relative z-10 mx-auto mt-16 flex min-h-[calc(100vh-64px)] w-[90%] max-w-[500px] flex-col rounded-[28px] border border-black/10 bg-white/35 px-4 py-6 text-center shadow-2xl backdrop-blur-md transition-colors duration-500 dark:border-white/10 dark:bg-black/35 dark:shadow-black/40">
        <ProfileHeader />
        <SocialLinks />
      </main>
    </div>
  );
}