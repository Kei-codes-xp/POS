import Nav from "./Nav";
const Layout = ({ children }) => {
    return (
        <div className="flex h-screen">
            <Nav />
            <div className="flex  gap-10 w-full">
                <main className="flex w-full">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
