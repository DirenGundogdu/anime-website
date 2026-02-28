import { AnimeCard } from "./components/AnimeCard/AnimeCard";
import { AnimeSection } from "./components/AnimeSection/AnimeSection";

const animes = [
  {
    title: "Jujutsu Kaisen",
    description:
      "In a world where human misery, hatred, and fear manifest as invisible, lethal monsters known as Curses, humanity's only defense lies in the hands of the Jujutsu Sorcerers. These elite warriors harness their own negative emotions to fuel Cursed Energy, a volatile power used to exorcise the shadows that prey on the innocent. " +
      "The story centers on Yuji Itadori, a high school student with unnatural physical prowess who leads a mundane life until he encounters a cursed object of legendary proportions. In a desperate gamble to save his friends from a Special Grade Curse, Yuji consumes a rotting, mummified finger belonging to Ryomen Sukuna, the \"King of Curses.\" This act of self-sacrifice makes him the vessel for the most powerful and malevolent entity in history. " +
      "Rather than being executed immediately, Yuji is given a stay of execution: he must join Tokyo Jujutsu High and find the remaining nineteen fingers of Sukuna. Once he has consumed them all, the sorcerers plan to kill Yuji to eliminate Sukuna forever. " +
      "Under the mentorship of the eccentric and \"honored\" Satoru Gojo—the strongest sorcerer alive—Yuji enters a brutal world alongside his classmates, the stoic Megumi Fushiguro and the fiercely independent Nobara Kugisaki. " +
      "As they face off against sentient Curses plotting to overthrow humanity and replace it with a world of pure cursed energy, the line between hero and monster begins to blur. " +
      "Jujutsu Kaisen is a masterpiece of modern dark fantasy that subverts typical Shonen tropes. It explores the heavy philosophical weight of \"what constitutes a proper death\" and the grim reality that being a sorcerer means becoming a \"cog\" in a machine fueled by endless tragedy and sacrifice. " +
      "With its intricate power system—defined by the reality-warping Domain Expansions—and its unflinching look at the consequences of violence, Jujutsu Kaisen is a pulse-pounding descent into a world where the only thing more dangerous than a curse is the human heart itself.",
    videoUrl: "https://www.youtube.com/watch?v=pkKu9hLT-t8",
    cardImages: ["/jjk/jjk-1.jpg", "/jjk/jjk-2.jpg"],
    bgImages: ["/jjk/jjk-6.jpg", "/jjk/jjk-7.jpg", "/jjk/jjk-4.jpg"],
  },
  {
    title: "Demon Slayer",
    description:
      "Set against the snow-covered backdrop of the Taisho era in Japan, Demon Slayer: Kimetsu no Yaiba is a masterpiece of dark fantasy that explores the thin line between humanity and monstrosity. The story follows Tanjiro Kamado, a kind-hearted boy who sells charcoal to support his impoverished family. His life is shattered in a single afternoon when he returns home to find his entire family slaughtered by a demon, with his younger sister, Nezuko, as the sole survivor. " +
      "However, the tragedy is doubled: Nezuko has been transformed into a bloodthirsty demon herself. Yet, in a miracle that defies the laws of nature, she retains a spark of human emotion and a protective instinct toward her brother. Driven by an unwavering resolve to restore Nezuko's humanity and avenge his fallen family, Tanjiro sets out on a perilous journey to join the Demon Slayer Corps—an underground organization that has waged a secret war against demons for centuries. " +
      "Under the guidance of the stoic Water Hashira, Giyu Tomioka, and through the grueling training of Sakonji Urokodaki, Tanjiro masters the Water Breathing style. Along his journey, he forms an unlikely trio with the cowardly yet lightning-fast Zenitsu Agatsuma and the wild, dual-wielding Inosuke Hashibira. Together, they face the Twelve Kizuki, the most powerful demons serving under the progenitor of all evil: Muzan Kibutsuji. " +
      "What sets Demon Slayer apart is its profound empathy. Even as Tanjiro strikes down his enemies with breathtaking sword techniques—rendered with stunning, ukiyo-e-inspired visuals—the story often pauses to show the tragic human lives these demons once led. It is a tale of unbreakable bonds, the weight of grief, and the indomitable spirit of a boy whose kindness remains his sharpest blade. " +
      "With its blend of heart-wrenching emotion, high-stakes action, and the legendary Hinokami Kagura (Dance of the Fire God), Demon Slayer is more than just a battle; it is a testament to the power of family and the light that persists even in the darkest of nights.",
    videoUrl: "https://www.youtube.com/watch?v=x7uLutVRBfI",
    cardImages: ["/demon-slayer/ds-1.jpg", "/demon-slayer/ds-7.jpg", "/demon-slayer/ds-8.jpg"],
    bgImages: ["/demon-slayer/ds-2.jpg", "/demon-slayer/ds-4.jpg", "/demon-slayer/ds-3.jpg"],
  },
];

export default function Home() {
  const imageGroups = animes.map((a) => a.cardImages);

  return (
    <main>
      {/* AnimeCard — fixed, sol ortada */}
      <div className="fixed z-50 top-28 left-1/2 -translate-x-1/2 md:top-1/2 md:left-32 md:-translate-y-1/2 md:translate-x-0">
        <AnimeCard title="Best Animes" imageGroups={imageGroups} score={0} />
      </div>

      {/* Anime Section'lar */}
      {animes.map((anime, index) => (
        <AnimeSection key={index} {...anime} />
      ))}
    </main>
  );
}
