import Header from "@/components/landing/layout/Header";
import Landing from "@/components/landing/Landing";

export default function Home() {
  return (
    <div className="relative h-screen">
      <Header overlay />
      <Landing />
    </div>
  );
}

