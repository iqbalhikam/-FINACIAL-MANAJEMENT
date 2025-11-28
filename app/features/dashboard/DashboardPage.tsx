

const DashboardPage = () => {
    return (
        <div>
            <h1 className="text-2xl font-bold">DashboardPage</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-black/10 backdrop-blur-2xl rounded-xl p-5">
                    <h1>Total Transaksi</h1>
                    <p>100</p>
                </div>
                <div className="bg-black/10 backdrop-blur-2xl rounded-xl p-5">
                    <h1>Total Transaksi</h1>
                    <p>100</p>
                </div>
                <div className="bg-black/10 backdrop-blur-2xl rounded-xl p-5">
                    <h1>Total Transaksi</h1>
                    <p>100</p>
                </div>
            </div>
        </div>
    );
}

export default DashboardPage;
