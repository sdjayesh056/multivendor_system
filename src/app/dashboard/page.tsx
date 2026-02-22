import { PortfolioChart } from "@/components/dashboard/PortfolioChart"
import { StoreFinancials } from "@/components/dashboard/StoreFinancials"
import { StoreStatistics } from "@/components/dashboard/StoreStatistics"
import { TopSoldProducts } from "@/components/dashboard/TopSoldProducts"
import { RecentOrders } from "@/components/dashboard/RecentOrders"
import { OutOfStock } from "@/components/dashboard/OutOfStock"

export default function DashboardPage() {
    return (
        <div className="pb-10">
            {/* Row 1 */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <PortfolioChart />
                <StoreFinancials />
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">
                <StoreStatistics />
                <TopSoldProducts />
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">
                <RecentOrders />
                <OutOfStock />
            </div>
        </div>
    )
}
