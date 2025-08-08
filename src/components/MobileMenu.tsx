export default function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-end">
      <div className="bg-white w-2/3 p-4">
        <button className="mb-4" onClick={onClose}>
          ✕
        </button>
        <nav className="flex flex-col space-y-4">
          <a href="#">Home</a>
          <a href="#">Videos</a>
          <a href="#">About</a>
        </nav>
      </div>
    </div>
  );
}