import Loader from "@/components/landing/layout/Loader";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#050507]/85 backdrop-blur-md select-none"
    >
      <div className="dark">
        <Loader />
      </div>
    </div>
  );
}

