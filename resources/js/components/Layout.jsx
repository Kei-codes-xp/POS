import Nav from './Nav'

const Layout = ({children})=>{
    return (
        <div className='flex h-screen'>

            <Nav/>
            
            <main className="h-4/5 w-10/12 mt-20 rounded-md border-2 border-gray-300 shadow-md p-6 overflow-auto">
                {children}
            </main>
        </div>

    )
}

export default Layout;