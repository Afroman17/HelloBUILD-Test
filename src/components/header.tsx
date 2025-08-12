export default function Header() {
    return (
      <header className="flex items-center justify-between p-4 bg-white">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-white flex items-center justify-center">
                <div className="w-1 h-1 bg-black"></div>
            </div>
          </div>
          <span className="font-semibold text-lg text-black">Square</span>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2">🛒</button>
          <button className="p-2">☰</button>
        </div>
      </header>
    );
  }