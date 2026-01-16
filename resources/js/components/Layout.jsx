import Nav from "./Nav";

const Layout = ({ children }) => {
  const user = {
    name: "John Doe",
    role: "Admin",
  };

  return (
    <div className="flex h-screen font-poppins">
      <Nav />

      <div className="flex-1 flex flex-col">
        <header className="flex justify-between items-center p-4 bg-white">
          <div className="flex items-center gap-2">

          </div>

          <div className="flex flex-col items-end">
            <span className="font-semibold">{user.name}</span>
            <span className="text-gray-500 text-sm">{user.role}</span>
          </div>
        </header>

        <div className="flex  gap-10 w-full">
        <main className="w-full p-6">
          {children}
        </main>
        </div>
      </div>
    </div>
  );
};



export default Layout;
