import Header from "../components/Header";
import VideoPlayer from "../components/VideoPlayer";

export default function HomePage() {
  return (
    <main>
      <Header />
      <section className="p-4">
        <h2 className="text-2xl font-bold mb-4">Featured Video</h2>
        <VideoPlayer />
      </section>
    </main>
  );
}