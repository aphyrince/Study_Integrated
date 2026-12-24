const ResponsivePage = () => {
    return (
        <div className='flex flex-col gap-20'>
            <div className='grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                <p>wow!</p>
                <p>wow!</p>
                <p>wow!</p>
                <p>wow!</p>
                <p>wow!</p>
            </div>
            <div className='flex flex-col md:flex-row gap-4'>
                <aside className='w-full md:w-64 shrink-0 bg-amber-300'>Sidebar</aside>
                <main className='min-w-0 flex-1'>Main Content</main>
            </div>
        </div>
    );
};

export default ResponsivePage;
