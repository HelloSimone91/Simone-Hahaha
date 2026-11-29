import Header from "@/components/Header";
import GalleryWall from "@/components/GalleryWall";
import StarburstDivider from "@/components/StarburstDivider";

export default function ArtPage() {
  return (
    <div className="min-h-screen bg-[#f7f3e8] text-stone-950">
      <Header />
      <main className="ideas-page">
        <StarburstDivider />
        <GalleryWall />
      </main>
    </div>
  );
}
