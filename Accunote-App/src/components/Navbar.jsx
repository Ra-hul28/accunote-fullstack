import { useState, useEffect } from "react";
import { Menu, LayoutDashboard, Users, BarChart3, Settings } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [open, setOpen] = useState(window.innerWidth > 768);

  useEffect(() => {
    const handleResize = () => {
      const mobileView = window.innerWidth <= 768;
      setIsMobile(mobileView);
      setOpen(!mobileView);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/" },
    { name: "Customers", icon: <Users size={20} />, path: "/customers" },
    { name: "Reports", icon: <BarChart3 size={20} />, path: "/reports" },
    { name: "Settings", icon: <Settings size={20} />, path: "/settings" },
  ];

  return (
    <>
      {isMobile && (
        <div className="w-full bg-gray-900 text-white flex items-center justify-between px-4 py-3 shadow-lg fixed top-0 left-0 z-50">
          <h1 className="text-xl font-bold">Accunote</h1>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-xl bg-gray-700 hover:bg-gray-600"
          >
            <Menu size={22} />
          </button>
        </div>
      )}

      <div
        className={`bg-gray-900 text-white p-4 shadow-2xl fixed h-full top-0 left-0 transition-all duration-300 z-40
        ${isMobile ? (open ? "w-64" : "w-0 overflow-hidden") : open ? "w-64" : "w-20"}`}
      >
        {!isMobile && (
          <div className="flex items-center justify-between mb-8">
            <h1 className={`text-2xl font-bold tracking-wide ${!open ? "hidden" : ""}`}>
              Accunote
            </h1>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-xl bg-gray-700 hover:bg-gray-600"
            >
              <Menu size={22} />
            </button>
          </div>
        )}

        <ul className="space-y-4 mt-16 md:mt-0">
          {menuItems.map((item, index) => (
            <li key={index} onClick={() => isMobile && setOpen(false)}>
              <Link
                to={item.path}
                className={`flex items-center ${
                  open ? "gap-4" : "justify-center"
                } p-3 rounded-xl cursor-pointer hover:bg-gray-700 transition-all`}
              >
                {item.icon}
                {open && <span className="text-lg">{item.name}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {isMobile && open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-30"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Navbar;