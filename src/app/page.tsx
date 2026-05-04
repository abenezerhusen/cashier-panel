"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  ChevronDown,
  ChevronUp,
  Ticket,
  Trophy,
  ArrowLeftRight,
  LayoutDashboard,
  Settings,
  LogOut,
  Download,
  Search,
  User,
  Mail,
  FolderOpen,
  UserCircle,
  CircleDollarSign,
  Info,
  Lock,
  LockOpen,
  Calendar,
  Hash,
  DollarSign
} from "lucide-react";

type PageType = "tickets" | "super-jackpots" | "withdraw-deposit" | "dashboard" | "settings";

export default function CashierPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [currentPage, setCurrentPage] = useState<PageType>("tickets");

  if (!isLoggedIn) {
    return <LoginPage onLogin={(user, pwd) => {
      setIsLoggedIn(true);
      setUsername(user);
      setLoginPassword(pwd);
    }} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-[#2d2d2d] text-white h-16 flex items-center justify-between px-6 shadow-md">
        <div className="flex items-center gap-3">
          <div className="bg-white text-[#2d2d2d] px-4 py-2 rounded-md font-bold text-base tracking-tight">
            PLAY<span className="text-green-600">CORE</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <User className="w-4 h-4" />
          <span>{username}</span>
          <span className="text-gray-400">|</span>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <aside className="w-52 bg-white border-r border-gray-200 flex flex-col shadow-sm">
          <div
            className="flex items-center justify-between p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={() => setSidebarExpanded(!sidebarExpanded)}
          >
            <div className="flex items-center gap-2.5 text-gray-700">
              <div className="w-5 h-5 flex flex-col justify-center gap-1">
                <div className="h-0.5 bg-gray-600 rounded"></div>
                <div className="h-0.5 bg-gray-600 rounded"></div>
                <div className="h-0.5 bg-gray-600 rounded"></div>
              </div>
              <span className="font-medium text-sm">Options</span>
            </div>
            {sidebarExpanded ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
          </div>

          {sidebarExpanded && (
            <nav className="flex-1 py-1">
              <NavItem
                icon={<Ticket className="w-5 h-5" />}
                label="Tickets"
                active={currentPage === "tickets"}
                onClick={() => setCurrentPage("tickets")}
              />
              <NavItem
                icon={<Trophy className="w-5 h-5" />}
                label="Super Jackpots"
                active={currentPage === "super-jackpots"}
                onClick={() => setCurrentPage("super-jackpots")}
                highlight
              />
              <NavItem
                icon={<ArrowLeftRight className="w-5 h-5" />}
                label="Withdraw/Deposit"
                active={currentPage === "withdraw-deposit"}
                onClick={() => setCurrentPage("withdraw-deposit")}
                highlight
              />
              <NavItem
                icon={<LayoutDashboard className="w-5 h-5" />}
                label="Dashboard"
                active={currentPage === "dashboard"}
                onClick={() => setCurrentPage("dashboard")}
                highlight
              />
              <NavItem
                icon={<Settings className="w-5 h-5" />}
                label="Setting"
                active={currentPage === "settings"}
                onClick={() => setCurrentPage("settings")}
                highlight
              />
              <NavItem
                icon={<LogOut className="w-5 h-5" />}
                label="Logout"
                onClick={() => {
                  setIsLoggedIn(false);
                  setUsername("");
                  setLoginPassword("");
                  setCurrentPage("tickets");
                }}
              />
              <NavItem icon={<Download className="w-5 h-5" />} label="Download Fixture" />
            </nav>
          )}

          <div className="p-4 border-t border-gray-200 text-xs text-gray-500 font-semibold">
            VERSION 8.1
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-auto bg-gray-50">
          {currentPage === "tickets" && <TicketsPage />}
          {currentPage === "super-jackpots" && <SuperJackpotsPage />}
          {currentPage === "withdraw-deposit" && <WithdrawDepositPage />}
          {currentPage === "dashboard" && <DashboardPage username={username} password={loginPassword} />}
          {currentPage === "settings" && <SettingsPage />}
        </main>

        {/* Right Sidebar - Hide on Dashboard and Settings */}
        {currentPage !== "dashboard" && currentPage !== "settings" && (
          <aside className="w-96 bg-white border-l border-gray-200 flex flex-col shadow-sm">
            {currentPage === "tickets" && <TicketsRightSidebar />}
            {currentPage === "super-jackpots" && <JackpotsRightSidebar />}
            {currentPage === "withdraw-deposit" && <RecentTransactionsRightSidebar />}
          </aside>
        )}
      </div>
    </div>
  );
}

function NavItem({
  icon,
  label,
  active = false,
  onClick,
  highlight = false
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
  highlight?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors ${
        active
          ? highlight
            ? "text-yellow-600 bg-yellow-50 border-l-4 border-yellow-500"
            : "text-blue-600 bg-blue-50 border-l-4 border-blue-600"
          : "text-gray-700 border-l-4 border-transparent"
      }`}
    >
      <div className="w-5 h-5 flex items-center justify-center">{icon}</div>
      <span className={highlight && active ? "font-semibold" : ""}>{label}</span>
    </button>
  );
}

function TicketsPage() {
  const [activeTab, setActiveTab] = useState("sell");

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 max-w-2xl">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6 bg-gray-100 p-1 h-auto">
          <TabsTrigger
            value="sell"
            className="data-[state=active]:bg-white data-[state=active]:text-blue-600 text-gray-600 font-medium py-2.5"
          >
            Sell Ticket
          </TabsTrigger>
          <TabsTrigger
            value="payout"
            className="data-[state=active]:bg-white data-[state=active]:text-blue-600 text-gray-600 font-medium py-2.5"
          >
            Payout and Cancel
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sell" className="space-y-6 mt-4">
          <div className="relative">
            <Input
              placeholder="Enter Coupon ID"
              className="pr-10 h-11 border-gray-300"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>

          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="relative mb-6">
              <div className="w-24 h-28 bg-gray-50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="space-y-2">
                  <div className="w-14 h-1 bg-gray-300 mx-auto rounded"></div>
                  <div className="w-14 h-1 bg-gray-300 mx-auto rounded"></div>
                  <div className="w-14 h-1 bg-gray-300 mx-auto rounded"></div>
                </div>
              </div>
              <div className="absolute -top-2 -right-2 w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center border-3 border-white shadow-sm">
                <div className="flex gap-0.5">
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-sm">Please provide valid ticket number.</p>
          </div>
        </TabsContent>

        <TabsContent value="payout" className="space-y-6 mt-4">
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="bg-gray-800 text-white hover:bg-gray-700 hover:text-white border-gray-800 h-11 px-4"
            >
              Pay Winner
              <ChevronDown className="ml-2 w-4 h-4" />
            </Button>
            <div className="relative flex-1">
              <Input
                placeholder="Input Receipt ID"
                className="pr-10 h-11 border-gray-300"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="relative mb-6">
              <div className="w-24 h-28 bg-gray-50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="space-y-2">
                  <div className="w-14 h-1 bg-gray-300 mx-auto rounded"></div>
                  <div className="w-14 h-1 bg-gray-300 mx-auto rounded"></div>
                  <div className="w-14 h-1 bg-gray-300 mx-auto rounded"></div>
                </div>
              </div>
              <div className="absolute -top-2 -right-2 w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center border-3 border-white shadow-sm">
                <div className="flex gap-0.5">
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-sm">Please provide valid receipt number.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function SuperJackpotsPage() {
  const [activeTab, setActiveTab] = useState("sell");

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 max-w-2xl">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6 bg-gray-100 p-1 h-auto">
          <TabsTrigger
            value="sell"
            className="data-[state=active]:bg-white data-[state=active]:text-blue-600 text-gray-600 font-medium py-2.5"
          >
            Sell Jackpot
          </TabsTrigger>
          <TabsTrigger
            value="payout"
            className="data-[state=active]:bg-white data-[state=active]:text-blue-600 text-gray-600 font-medium py-2.5"
          >
            Payout and Cancel
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sell" className="space-y-6 mt-4">
          <div className="relative">
            <Input
              placeholder="Input Jackpot CouponID"
              className="pr-10 h-11 border-gray-300"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>

          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="relative mb-6">
              <div className="w-24 h-28 bg-gray-50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="space-y-2">
                  <div className="w-14 h-1 bg-gray-300 mx-auto rounded"></div>
                  <div className="w-14 h-1 bg-gray-300 mx-auto rounded"></div>
                  <div className="w-14 h-1 bg-gray-300 mx-auto rounded"></div>
                </div>
              </div>
              <div className="absolute -top-2 -right-2 w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center border-3 border-white shadow-sm">
                <div className="flex gap-0.5">
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                </div>
              </div>
            </div>
            <p className="text-blue-600 text-sm">Please provide valid jackpot coupon ID.</p>
          </div>
        </TabsContent>

        <TabsContent value="payout" className="space-y-6 mt-4">
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="bg-gray-800 text-white hover:bg-gray-700 hover:text-white border-gray-800 h-11 px-4"
            >
              Pay Winner
              <ChevronDown className="ml-2 w-4 h-4" />
            </Button>
            <div className="relative flex-1">
              <Input
                placeholder="Input Receipt ID"
                className="pr-10 h-11 border-gray-300"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="relative mb-6">
              <div className="w-24 h-28 bg-gray-50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="space-y-2">
                  <div className="w-14 h-1 bg-gray-300 mx-auto rounded"></div>
                  <div className="w-14 h-1 bg-gray-300 mx-auto rounded"></div>
                  <div className="w-14 h-1 bg-gray-300 mx-auto rounded"></div>
                </div>
              </div>
              <div className="absolute -top-2 -right-2 w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center border-3 border-white shadow-sm">
                <div className="flex gap-0.5">
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-sm">Please provide valid receipt number.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function TicketsRightSidebar() {
  const handleLaunchFixtures = () => {
    // Open betting site in new window
    window.open("https://playcore.bet", "_blank");
  };

  return (
    <>
      <div className="bg-gradient-to-br from-[#1a3554] to-[#2d5a8c] p-6 text-white">
        <p className="text-sm mb-3.5 leading-relaxed">Click the button below to launch the game fixtures</p>
        <Button
          onClick={handleLaunchFixtures}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 h-auto shadow-lg"
        >
          Launch Fixtures
        </Button>
      </div>

      <div className="p-6 flex-1">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Today Slips</h2>

        <Tabs defaultValue="inbox" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6 bg-gray-100 p-1 h-auto">
            <TabsTrigger
              value="inbox"
              className="text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white px-2 py-2"
            >
              <Mail className="w-3 h-3 mr-1" />
              Inbox
            </TabsTrigger>
            <TabsTrigger
              value="cancelled"
              className="text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white px-2 py-2"
            >
              Cancelled Slips
            </TabsTrigger>
            <TabsTrigger
              value="all"
              className="text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white px-2 py-2"
            >
              All Slips
            </TabsTrigger>
          </TabsList>

          <TabsContent value="inbox" className="text-center py-12">
            <p className="text-gray-700 text-sm font-medium tracking-wide">NO MESSAGE FROM THE COMPANY YET.</p>
          </TabsContent>

          <TabsContent value="cancelled" className="text-center py-12">
            <p className="text-gray-600 text-sm">No cancelled slips</p>
          </TabsContent>

          <TabsContent value="all" className="text-center py-12">
            <p className="text-gray-600 text-sm">No slips available</p>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}

function JackpotsRightSidebar() {
  return (
    <div className="p-6 flex-1 flex flex-col">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Today Jackpots</h2>

      <div className="border border-gray-200 rounded-lg overflow-hidden flex-1 flex flex-col">
        {/* Table Header */}
        <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-200">
          <div className="px-4 py-3 text-sm font-medium text-gray-700">Coupon ID</div>
          <div className="px-4 py-3 text-sm font-medium text-gray-700">Stake</div>
          <div className="px-4 py-3 text-sm font-medium text-gray-700">Jackpot ID</div>
        </div>

        {/* Table Body - Empty State */}
        <div className="flex-1 flex flex-col items-center justify-center py-16 bg-white">
          <FolderOpen className="w-16 h-16 text-gray-300 mb-3" strokeWidth={1.5} />
          <p className="text-gray-400 text-sm">No Data</p>
        </div>
      </div>
    </div>
  );
}

function WithdrawDepositPage() {
  const [withdrawPhone, setWithdrawPhone] = useState("");
  const [withdrawDialogOpen, setWithdrawDialogOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const handleGetWithdrawRequest = () => {
    if (withdrawPhone) {
      setWithdrawDialogOpen(true);
    }
  };

  const handleRequestWithdraw = () => {
    console.log("Withdraw request:", withdrawPhone, withdrawAmount);
    setWithdrawDialogOpen(false);
    setWithdrawAmount("");
  };

  return (
    <>
      <div className="max-w-2xl space-y-8">
        {/* Deposit Money Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Deposit Money</h2>

          <div className="space-y-4">
            <div className="relative">
              <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Enter Receiver phonenumber"
                className="pl-10 h-11 border-gray-300"
              />
              <Info className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>

            <div className="relative">
              <CircleDollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Deposit Amount"
                type="number"
                className="pl-10 h-11 border-gray-300"
              />
            </div>

            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold h-11 shadow-md">
              Deposit
            </Button>
          </div>
        </div>

        {/* Withdraw Money Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Withdraw Money</h2>

          <div className="space-y-4">
            <div className="relative">
              <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Enter account owner phonenumber"
                value={withdrawPhone}
                onChange={(e) => setWithdrawPhone(e.target.value)}
                className="pl-10 h-11 border-gray-300"
              />
              <Info className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>

            <Button
              onClick={handleGetWithdrawRequest}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold h-11 shadow-md"
            >
              Get Withdraw Request
            </Button>
          </div>
        </div>
      </div>

      {/* Withdraw Request Dialog */}
      <Dialog open={withdrawDialogOpen} onOpenChange={setWithdrawDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">Withdraw Request</DialogTitle>
          </DialogHeader>

          <div className="flex flex-col items-center justify-center py-6">
            <div className="relative mb-4">
              <div className="w-20 h-24 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="space-y-2">
                  <div className="w-12 h-1 bg-gray-300 mx-auto rounded"></div>
                  <div className="w-12 h-1 bg-gray-300 mx-auto rounded"></div>
                  <div className="w-12 h-1 bg-gray-300 mx-auto rounded"></div>
                </div>
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                <div className="flex gap-0.5">
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-2">No Data</p>
            <p className="text-sm text-gray-600 text-center mb-4">
              No withdraw request found. Click on "Request Withdraw" and request withdrawal on behalf of the user.
            </p>

            <div className="w-full space-y-3">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-gray-600">ETB</span>
                <Input
                  type="number"
                  placeholder="Enter amount to request"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  className="pl-14 h-11 border-gray-300"
                />
              </div>

              <Button
                onClick={handleRequestWithdraw}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold h-11"
              >
                Request Withdraw
              </Button>
            </div>
          </div>

          <DialogFooter className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setWithdrawDialogOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={() => setWithdrawDialogOpen(false)}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            >
              OK
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function RecentTransactionsRightSidebar() {
  return (
    <div className="p-6 flex-1 flex flex-col">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Transactions</h2>

      <div className="border border-gray-200 rounded-lg overflow-hidden flex-1 flex flex-col">
        {/* Table Header */}
        <div className="grid grid-cols-5 bg-gray-50 border-b border-gray-200">
          <div className="px-3 py-3 text-sm font-medium text-gray-700">ID</div>
          <div className="px-3 py-3 text-sm font-medium text-gray-700">Time</div>
          <div className="px-3 py-3 text-sm font-medium text-gray-700">Phone</div>
          <div className="px-3 py-3 text-sm font-medium text-gray-700">Type</div>
          <div className="px-3 py-3 text-sm font-medium text-gray-700">Amount</div>
        </div>

        {/* Table Body - Empty State */}
        <div className="flex-1 flex flex-col items-center justify-center py-16 bg-white">
          <FolderOpen className="w-16 h-16 text-gray-300 mb-3" strokeWidth={1.5} />
          <p className="text-gray-400 text-sm">No Data</p>
        </div>
      </div>
    </div>
  );
}

function DashboardPage({ username, password }: { username: string; password: string }) {
  const [credential, setCredential] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [unlockError, setUnlockError] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showMine, setShowMine] = useState(false);

  const handleUnlock = () => {
    // Unlock using the currently logged-in user's login password
    if (credential.length > 0 && credential === password) {
      setIsAuthenticated(true);
      setUnlockError("");
    } else {
      setUnlockError("Incorrect password. Please use your login password.");
    }
  };

  const handleFilter = () => {
    console.log("Filtering with dates:", startDate, endDate, "Show Mine:", showMine);
    // Filter logic would go here
  };

  const handlePrint = () => {
    window.print();
  };

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[600px]">
        <div className="bg-white rounded-lg border-2 border-gray-300 p-12 max-w-xl w-full">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 mb-6">
              <Lock className="w-20 h-20 text-gray-600" strokeWidth={2} />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">{username}</h2>
            <p className="text-gray-600 text-sm leading-relaxed px-4">
              This page requires further authentication. You have to first provide the right credential before accessing this page.
            </p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="password"
                placeholder="Enter your credential"
                value={credential}
                onChange={(e) => {
                  setCredential(e.target.value);
                  if (unlockError) setUnlockError("");
                }}
                className="pl-10 h-12 border-gray-300"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleUnlock();
                  }
                }}
              />
            </div>

            {unlockError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
                {unlockError}
              </div>
            )}

            <Button
              onClick={handleUnlock}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold h-12 shadow-md"
            >
              <LockOpen className="w-4 h-4 mr-2" />
              Unlock
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Phase 2: Statistics Dashboard
  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Filter Section */}
      <div className="bg-gray-100 p-4 mb-6 rounded-lg flex items-center gap-4 flex-wrap">
        <div className="relative">
          <Input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            placeholder="Select date"
            className="h-10 pr-10 bg-white border-gray-300 w-48"
          />
          <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        <div className="relative">
          <Input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            placeholder="Select date"
            className="h-10 pr-10 bg-white border-gray-300 w-48"
          />
          <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="show-mine"
            checked={showMine}
            onCheckedChange={(checked) => setShowMine(checked as boolean)}
          />
          <label htmlFor="show-mine" className="text-sm text-gray-700 cursor-pointer">
            Show Mine
          </label>
        </div>

        <Button
          onClick={handleFilter}
          className="bg-red-500 hover:bg-red-600 text-white h-10 px-6"
        >
          Filter
        </Button>

        <Button
          onClick={handlePrint}
          className="bg-blue-600 hover:bg-blue-700 text-white h-10 px-6"
        >
          Print
        </Button>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-2 gap-6">
        {/* Total Sold */}
        <StatCard title="Total Sold" value="0 tickets" icon="hash" />

        {/* Total Price */}
        <StatCard title="Total Price" value="0.00 ETB" icon="currency" />

        {/* Total jackpots Sold */}
        <StatCard title="Total jackpots Sold" value="0 jackpots" icon="hash" />

        {/* Sold jackpots Price */}
        <StatCard title="Sold jackpots Price" value="0.00 ETB" icon="currency" />

        {/* Total Deposit Amount */}
        <StatCard title="Total Deposit Amount" value="0.00 ETB" icon="currency" />

        {/* Total Withdraw Amount */}
        <StatCard title="Total Withdraw Amount" value="0.00 ETB" icon="currency" />

        {/* Total paid tickets */}
        <StatCard title="Total paid tickets" value="0.00 tickets" icon="hash" />

        {/* Total paid amount */}
        <StatCard title="Total paid amount" value="0.00 ETB" icon="currency" />

        {/* Phase 3: Additional Statistics */}
        {/* Total paid jackpots */}
        <StatCard title="Total paid jackpots" value="0.00 jackpots" icon="hash" />

        {/* Total paid amount (for jackpots) */}
        <StatCard title="Total paid amount" value="0.00 ETB" icon="currency" />

        {/* Grand Net - Full width */}
        <div className="col-span-2">
          <StatCard title="Grand Net" value="0.00 ETB" icon="currency" />
        </div>
      </div>

      {/* Two-Day Payable Report Section */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Two-Day Payable Report</h2>
        <div className="grid grid-cols-2 gap-6">
          <StatCard title="Bets" value="0.00 tickets" icon="hash" />
          <StatCard title="Payable Amount" value="0.00 ETB" icon="currency" />
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon
}: {
  title: string;
  value: string;
  icon: "hash" | "currency";
}) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <h3 className="text-base font-semibold text-gray-800 mb-4">{title}</h3>
      <div className="flex items-center gap-2 text-gray-700">
        {icon === "hash" && <Hash className="w-5 h-5 text-gray-600" />}
        {icon === "currency" && <DollarSign className="w-5 h-5 text-gray-600" />}
        <span className="text-lg">{value}</span>
      </div>
    </div>
  );
}

function LoginPage({ onLogin }: { onLogin: (username: string, password: string) => void }) {
  const [branchId, setBranchId] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    // Sample credentials: Branch: PC001, Username: abenezer, Password: admin123
    if (branchId === "PC001" && username === "abenezer" && password === "admin123") {
      onLogin("Abenezer Husen", password);
    } else {
      setError("Invalid credentials. Try: Branch: PC001, Username: abenezer, Password: admin123");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-block bg-gray-800 text-white px-6 py-3 rounded-md font-bold text-2xl tracking-tight mb-4">
            PLAY<span className="text-green-500">CORE</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mt-4">Cashier Login</h2>
          <p className="text-sm text-gray-600 mt-2">Enter your credentials to access the system</p>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Branch ID or Signature"
              value={branchId}
              onChange={(e) => setBranchId(e.target.value)}
              className="pl-10 h-12 border-gray-300"
            />
          </div>

          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="pl-10 h-12 border-gray-300"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              className="pl-10 h-12 border-gray-300"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
              {error}
            </div>
          )}

          <Button
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold h-12 shadow-md mt-2"
          >
            Login
          </Button>

          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded text-xs text-blue-800">
            <p className="font-semibold mb-1">Demo Credentials:</p>
            <p>Branch ID: <strong>PC001</strong></p>
            <p>Username: <strong>abenezer</strong></p>
            <p>Password: <strong>admin123</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsPage() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChangePassword = () => {
    // Handle password change logic here
    console.log("Password change requested");
  };

  return (
    <div className="w-full max-w-2xl">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Change Your Password</h2>

        <div className="space-y-4">
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="password"
              placeholder="Old Password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className="pl-10 h-12 border-gray-300"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="pl-10 h-12 border-gray-300"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="pl-10 h-12 border-gray-300"
            />
          </div>

          <Button
            onClick={handleChangePassword}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold h-12 shadow-md mt-2"
          >
            Change Password
          </Button>
        </div>
      </div>
    </div>
  );
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 max-w-2xl">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">{title}</h2>
      <p className="text-gray-600">This page is under construction.</p>
    </div>
  );
}
