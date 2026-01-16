import Nav from "./Nav";

const Layout = ({ children }) => {
  const user = {
    name: "John Doe",
    role: "Admin",
  };

  return (
    <div className="flex flex-col h-screen font-poppins bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="flex justify-between items-center px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[oklch(40.3%_0.066_243.157)] to-[oklch(29.3%_0.066_243.157)] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900">POS System</h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="font-semibold text-gray-900">{user.name}</span>
              <span className="text-gray-500 text-xs font-medium">{user.role}</span>
            </div>
            <div className="w-10 h-10 bg-[oklch(40.3%_0.066_243.157)] rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">JD</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container - Sidebar + Content */}
      <div className="flex flex-1 overflow-hidden">
        <Nav />
        
        {/* Main Content */}
        <main className="flex-1 p-8 overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
