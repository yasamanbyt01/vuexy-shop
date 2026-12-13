import { useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import "../assets/css/admin.css";

const navItems = [
  { to: "/admin", label: "داشبورد", icon: "tabler-smart-home", end: true },
  {
    to: "/admin/products",
    label: "محصولات",
    icon: "tabler-package",
    end: false,
  },
  {
    to: "/admin/categories",
    label: "دسته‌بندی‌ها",
    icon: "tabler-category",
    end: false,
  },
  {
    to: "/admin/orders",
    label: "سفارش‌ها",
    icon: "tabler-shopping-cart",
    end: false,
  },
  {
    to: "/admin/users",
    label: "مشتریان",
    icon: "tabler-users",
    end: false,
  },
  {
    to: "/admin/reviews",
    label: "نظرات کاربران",
    icon: "tabler-message-circle",
    end: false,
  },
];

const getPageTitle = (pathname: string) => {
  if (pathname === "/admin/products/new") return "افزودن محصول";
  if (/^\/admin\/products\/\d+\/edit$/.test(pathname)) return "ویرایش محصول";
  if (pathname.startsWith("/admin/products")) return "مدیریت محصولات";
  if (pathname.startsWith("/admin/categories")) return "مدیریت دسته‌بندی‌ها";
  if (/^\/admin\/orders\/\d+$/.test(pathname)) return "جزئیات سفارش";
  if (pathname.startsWith("/admin/orders")) return "مدیریت سفارش‌ها";
  if (/^\/admin\/users\/\d+$/.test(pathname)) return "جزئیات مشتری";
  if (pathname.startsWith("/admin/reviews")) return "مدیریت نظرات";
  if (pathname.startsWith("/admin/users")) return "مدیریت مشتریان";
  return "داشبورد فروشگاه";
};

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarPinnedOpen, setSidebarPinnedOpen] = useState(true);
  const [sidebarHovered, setSidebarHovered] = useState(false);
  const sidebarExpanded = sidebarPinnedOpen || sidebarHovered;
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="admin-shell" dir="rtl">
      <div
        className={`admin-layout-container${sidebarPinnedOpen ? "" : " sidebar-collapsed"}`}
      >
        <aside
          className={`admin-sidebar${sidebarOpen ? " is-open" : ""}${sidebarExpanded ? " is-expanded" : " is-collapsed"}${sidebarPinnedOpen ? " is-pinned-open" : ""}`}
          aria-label="منوی مدیریت"
          onMouseEnter={() => setSidebarHovered(true)}
          onMouseLeave={() => setSidebarHovered(false)}
        >
          <div className="admin-sidebar-brand">
            <Link
              to="/admin"
              className="admin-brand-link"
              onClick={() => setSidebarOpen(false)}
              aria-label="VuexyShop"
            >
              <span className="admin-brand-logo" aria-hidden="true">
                <svg
                  width="32"
                  height="22"
                  viewBox="0 0 32 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0.00172773 0V6.85398C0.00172773 6.85398 -0.133178 9.01207 1.98092 10.8388L13.6912 21.9964L19.7809 21.9181L18.8042 9.88248L16.4951 7.17289L9.23799 0H0.00172773Z"
                    fill="currentColor"
                  />
                  <path
                    opacity="0.06"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M7.69824 16.4364L12.5199 3.23696L16.5541 7.25596L7.69824 16.4364Z"
                    fill="#161616"
                  />
                  <path
                    opacity="0.06"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M8.07751 15.9175L13.9419 4.63989L16.5849 7.28475L8.07751 15.9175Z"
                    fill="#161616"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M7.77295 16.3566L23.6563 0H32V6.88383C32 6.88383 31.8262 9.17836 30.6591 10.4057L19.7824 22H13.6938L7.77295 16.3566Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="admin-brand-name">VuexyShop</span>
            </Link>
            <button
              className="admin-sidebar-pin-toggle d-none d-xl-inline-flex"
              type="button"
              aria-label={
                sidebarPinnedOpen ? "جمع کردن منو" : "ثابت نگه داشتن منو"
              }
              aria-pressed={sidebarPinnedOpen}
              title={sidebarPinnedOpen ? "جمع کردن منو" : "باز نگه داشتن منو"}
              onClick={() => setSidebarPinnedOpen((current) => !current)}
            >
              <span
                className="admin-sidebar-toggle-indicator"
                aria-hidden="true"
              />
            </button>
            <button
              className="btn btn-icon btn-text-secondary d-xl-none"
              type="button"
              aria-label="بستن منو"
              onClick={() => setSidebarOpen(false)}
            >
              <i className="icon-base ti tabler-x" aria-hidden="true" />
            </button>
          </div>

          <div className="admin-sidebar-caption">مدیریت فروشگاه</div>
          <nav className="admin-sidebar-nav">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                title={!sidebarExpanded ? item.label : undefined}
                aria-label={item.label}
                className={({ isActive }) =>
                  `admin-sidebar-link${isActive ? " active" : ""}`
                }
              >
                <i className={`icon-base ti ${item.icon}`} aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="admin-sidebar-footer">
            <div className="admin-user-avatar" aria-hidden="true">
              {(user?.name?.trim().charAt(0) || "م").toLocaleUpperCase("fa-IR")}
            </div>
            <div className="admin-user-summary">
              <div className="admin-user-name">
                {user?.name || "مدیر فروشگاه"}
              </div>
              <div className="admin-user-role">مدیر سیستم</div>
            </div>
          </div>
        </aside>

        {sidebarOpen && (
          <button
            type="button"
            className="admin-sidebar-overlay"
            aria-label="بستن منو"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div className="admin-main">
          <header className="admin-topbar">
            <div className="d-flex align-items-center gap-2 min-w-0">
              <button
                type="button"
                className="btn btn-icon btn-text-secondary d-xl-none"
                aria-label="باز کردن منو"
                aria-expanded={sidebarOpen}
                onClick={() => setSidebarOpen(true)}
              >
                <i className="icon-base ti tabler-menu-2" aria-hidden="true" />
              </button>
              <div className="admin-topbar-title">
                <span className="text-body-secondary small admin-topbar-breadcrumb">
                  VuexyShop / پنل مدیریت
                </span>
                <h1 className="h5 mb-0">{getPageTitle(location.pathname)}</h1>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2 flex-shrink-0 admin-topbar-actions">
              <Link
                to="/"
                className="btn btn-label-secondary admin-topbar-action admin-store-link"
                aria-label="مشاهده فروشگاه"
                title="مشاهده فروشگاه"
              >
                <i
                  className="icon-base ti tabler-external-link"
                  aria-hidden="true"
                />
                <span className="admin-store-link-label-full">
                  مشاهده فروشگاه
                </span>
                <span className="admin-store-link-label-compact">فروشگاه</span>
              </Link>
              <button
                type="button"
                className="btn btn-outline-danger admin-topbar-action"
                onClick={handleLogout}
              >
                <i
                  className="icon-base ti tabler-logout me-sm-1"
                  aria-hidden="true"
                />
                <span className="d-none d-sm-inline">خروج</span>
              </button>
            </div>
          </header>

          <main className="admin-content">
            <Outlet />
          </main>

          <footer className="admin-footer">
            <span>VuexyShop</span>
            <span>پنل مدیریت فروشگاه</span>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
