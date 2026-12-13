import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { getCategories, type ApiCategory } from "../../services/categories";
import {
  getProducts,
  type ApiProduct,
  type ProductsResponse,
} from "../../services/products";
import {
  getAdminOrders,
  type AdminOrder,
  type OrderStatus,
} from "../../services/orders";
import { getAdminUsers, type AdminUser } from "../../services/users";
import { getAdminReviews } from "../../services/reviews";
import type { AdminReview } from "../../types/reviews";
import { formatPrice } from "../../utils/price";

const orderStatusLabels: Record<OrderStatus, string> = {
  pending: "در انتظار",
  processing: "در حال پردازش",
  shipped: "در حال ارسال",
  delivered: "تحویل شده",
  cancelled: "لغو شده",
};

const orderStatusClasses: Record<OrderStatus, string> = {
  pending: "bg-label-warning",
  processing: "bg-label-info",
  shipped: "bg-label-primary",
  delivered: "bg-label-success",
  cancelled: "bg-label-danger",
};

const orderStatuses: OrderStatus[] = [
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const dateLabel = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
};

const Dashboard = () => {
  const { user, token } = useAuth();
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [customers, setCustomers] = useState<AdminUser[]>([]);
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const loadDashboard = async () => {
      if (!token) {
        setError("نشست مدیر معتبر نیست. لطفاً دوباره وارد حساب شوید.");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");

      try {
        const [
          productResult,
          categoryResult,
          orderResult,
          userResult,
          reviewResult,
        ]: [
          ProductsResponse,
          ApiCategory[],
          AdminOrder[],
          AdminUser[],
          AdminReview[],
        ] = await Promise.all([
          getProducts({ page: 1, limit: 5 }),
          getCategories(),
          getAdminOrders(token),
          getAdminUsers(token),
          getAdminReviews(token),
        ]);

        if (!cancelled) {
          setProducts(productResult.data);
          setTotalProducts(productResult.meta.total);
          setCategories(categoryResult);
          setOrders(orderResult);
          setCustomers(userResult.filter((item) => item.role === "user"));
          setReviews(reviewResult);
        }
      } catch (requestError) {
        if (!cancelled) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "دریافت اطلاعات داشبورد با خطا مواجه شد. اتصال API را بررسی کنید.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void loadDashboard();
    return () => {
      cancelled = true;
    };
  }, [token, retryKey]);

  const recentOrders = useMemo(
    () =>
      [...orders]
        .sort((a, b) => {
          const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return dateB - dateA;
        })
        .slice(0, 5),
    [orders],
  );

  const orderCounts = useMemo(
    () =>
      orderStatuses.map((status) => ({
        status,
        count: orders.filter((order) => order.status === status).length,
      })),
    [orders],
  );

  const pendingReviews = reviews.filter(
    (review) => review.status === "pending",
  ).length;

  const statCards = [
    {
      label: "کل محصولات",
      value: totalProducts,
      link: "/admin/products",
      linkLabel: "مدیریت محصولات",
      icon: "tabler-package",
      tone: "primary",
    },
    {
      label: "دسته‌بندی‌ها",
      value: categories.length,
      link: "/admin/categories",
      linkLabel: "مدیریت دسته‌ها",
      icon: "tabler-category",
      tone: "success",
    },
    {
      label: "کل سفارش‌ها",
      value: orders.length,
      link: "/admin/orders",
      linkLabel: "مشاهده سفارش‌ها",
      icon: "tabler-shopping-cart",
      tone: "info",
    },
    {
      label: "مشتریان",
      value: customers.length,
      link: "/admin/users",
      linkLabel: "مشاهده مشتریان",
      icon: "tabler-users",
      tone: "warning",
    },
    {
      label: "نظرات در انتظار بررسی",
      value: pendingReviews,
      link: "/admin/reviews",
      linkLabel: "مدیریت نظرات",
      icon: "tabler-message-circle",
      tone: "danger",
    },
  ];

  return (
    <div className="admin-page admin-dashboard-page" dir="rtl">
      <div className="admin-page-heading">
        <div>
          <h2 className="mb-1">
            خوش آمدید{user?.name ? `، ${user.name}` : ""} 👋
          </h2>
          <p className="text-body-secondary mb-0">
            خلاصه‌ای از وضعیت فروشگاه و فعالیت‌های اخیر آن.
          </p>
        </div>
        <Link to="/admin/products" className="btn btn-primary">
          <i className="icon-base ti tabler-package me-1" aria-hidden="true" />
          مدیریت محصولات
        </Link>
      </div>

      {error && (
        <div
          className="alert alert-danger d-flex flex-wrap align-items-center justify-content-between gap-2"
          role="alert"
        >
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => setRetryKey((value) => value + 1)}
          >
            تلاش دوباره
          </button>
        </div>
      )}

      <div className="row g-4 mb-4">
        {statCards.map((card) => (
          <div className="col-12 col-sm-6 col-xxl-4" key={card.label}>
            <section className="card h-100 admin-dashboard-stat-card">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                  <span className="text-body-secondary small">
                    {card.label}
                  </span>
                  <span className="avatar avatar-md">
                    <span
                      className={`avatar-initial rounded bg-label-${card.tone}`}
                    >
                      <i
                        className={`icon-base ti ${card.icon} icon-lg`}
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </div>
                <h3 className="mb-2">
                  {loading ? (
                    <span
                      className="placeholder col-4"
                      aria-label="در حال بارگذاری"
                    />
                  ) : (
                    card.value.toLocaleString("fa-IR")
                  )}
                </h3>
                <Link to={card.link} className="small">
                  {card.linkLabel}
                  <i
                    className="icon-base ti tabler-arrow-left me-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </section>
          </div>
        ))}
      </div>

      <div className="row g-4 mb-4">
        <div className="col-12 col-xl-5">
          <section className="card h-100">
            <div className="card-header d-flex align-items-center justify-content-between gap-2">
              <div>
                <h5 className="card-title mb-1">وضعیت سفارش‌ها</h5>
                <p className="text-body-secondary small mb-0">
                  توزیع سفارش‌ها بر اساس وضعیت فعلی
                </p>
              </div>
              <Link to="/admin/orders" className="btn btn-label-primary btn-sm">
                همه سفارش‌ها
              </Link>
            </div>
            <div className="card-body">
              {loading ? (
                <div
                  className="text-center text-body-secondary py-4"
                  role="status"
                >
                  در حال دریافت اطلاعات...
                </div>
              ) : orders.length === 0 ? (
                <p className="text-body-secondary text-center py-4 mb-0">
                  هنوز سفارشی ثبت نشده است.
                </p>
              ) : (
                <div className="admin-dashboard-status-list">
                  {orderCounts.map(({ status, count }) => {
                    const percentage = orders.length
                      ? (count / orders.length) * 100
                      : 0;
                    return (
                      <div className="admin-dashboard-status-item" key={status}>
                        <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                          <span className="small">
                            {orderStatusLabels[status]}
                          </span>
                          <strong className="small" dir="ltr">
                            {count.toLocaleString("fa-IR")}
                          </strong>
                        </div>
                        <div
                          className="progress admin-dashboard-status-progress"
                          role="progressbar"
                          aria-label={orderStatusLabels[status]}
                          aria-valuenow={Math.round(percentage)}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div
                            className={`progress-bar ${orderStatusClasses[status].replace("bg-label-", "bg-")}`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </div>

        <div className="col-12 col-xl-7">
          <section className="card h-100">
            <div className="card-header d-flex align-items-center justify-content-between gap-2">
              <div>
                <h5 className="card-title mb-1">آخرین سفارش‌ها</h5>
                <p className="text-body-secondary small mb-0">
                  پنج سفارش اخیر ثبت‌شده در فروشگاه
                </p>
              </div>
              <Link to="/admin/orders" className="btn btn-label-primary btn-sm">
                مشاهده همه
              </Link>
            </div>
            {loading ? (
              <div className="card-body text-center py-5" role="status">
                در حال دریافت اطلاعات...
              </div>
            ) : recentOrders.length === 0 ? (
              <div className="card-body text-center text-body-secondary py-5">
                هنوز سفارشی برای نمایش وجود ندارد.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0 admin-dashboard-orders-table">
                  <thead>
                    <tr>
                      <th>سفارش</th>
                      <th>مشتری</th>
                      <th>مبلغ</th>
                      <th>وضعیت</th>
                      <th>تاریخ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id}>
                        <td>
                          <Link
                            to={`/admin/orders/${order.id}`}
                            className="fw-medium"
                          >
                            #{order.id.toLocaleString("fa-IR")}
                          </Link>
                        </td>
                        <td className="admin-dashboard-customer-cell">
                          {order.customerName || order.user?.name || "—"}
                        </td>
                        <td className="text-nowrap">
                          {formatPrice(order.total)}
                        </td>
                        <td>
                          <span
                            className={`badge ${orderStatusClasses[order.status]}`}
                          >
                            {orderStatusLabels[order.status]}
                          </span>
                        </td>
                        <td className="text-nowrap small text-body-secondary">
                          {dateLabel(order.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12 col-xl-8">
          <section className="card h-100">
            <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2">
              <div>
                <h5 className="card-title mb-1">محصولات فروشگاه</h5>
                <p className="text-body-secondary small mb-0">
                  پنج محصول از فهرست محصولات دریافت‌شده از API
                </p>
              </div>
              <Link
                to="/admin/products"
                className="btn btn-label-primary btn-sm"
              >
                مشاهده همه
              </Link>
            </div>
            {loading ? (
              <div className="card-body text-center py-5" role="status">
                در حال دریافت اطلاعات...
              </div>
            ) : products.length === 0 ? (
              <div className="card-body text-center py-5">
                <i
                  className="icon-base ti tabler-package-off icon-2xl text-body-secondary mb-3"
                  aria-hidden="true"
                />
                <p className="mb-0">هنوز محصولی برای نمایش وجود ندارد.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead>
                    <tr>
                      <th>محصول</th>
                      <th>دسته‌بندی</th>
                      <th>قیمت</th>
                      <th>موجودی</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id}>
                        <td>
                          <div className="d-flex align-items-center gap-3">
                            {product.images[0] ? (
                              <img
                                src={product.images[0]}
                                alt=""
                                className="admin-product-thumb"
                              />
                            ) : (
                              <span className="admin-product-thumb admin-product-thumb-placeholder">
                                <i
                                  className="icon-base ti tabler-photo"
                                  aria-hidden="true"
                                />
                              </span>
                            )}
                            <div className="min-w-0">
                              <div className="fw-medium text-truncate admin-product-name">
                                {product.name}
                              </div>
                              <small className="text-body-secondary" dir="ltr">
                                {product.sku}
                              </small>
                            </div>
                          </div>
                        </td>
                        <td>{product.category?.name ?? "—"}</td>
                        <td className="text-nowrap">
                          {formatPrice(product.price)}
                        </td>
                        <td>
                          <span
                            className={`badge ${product.stockCount > 0 ? "bg-label-success" : "bg-label-danger"}`}
                          >
                            {product.stockCount > 0 ? "موجود" : "ناموجود"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        <div className="col-12 col-xl-4">
          <section className="card h-100">
            <div className="card-header">
              <h5 className="card-title mb-0">دسترسی سریع</h5>
            </div>
            <div className="card-body d-grid gap-3">
              <Link to="/admin/products" className="admin-quick-link">
                <span className="avatar avatar-md">
                  <span className="avatar-initial rounded bg-label-primary">
                    <i
                      className="icon-base ti tabler-list-details"
                      aria-hidden="true"
                    />
                  </span>
                </span>
                <span className="flex-grow-1">
                  <strong className="d-block">فهرست محصولات</strong>
                  <small className="text-body-secondary">
                    جست‌وجو و بررسی موجودی
                  </small>
                </span>
                <i
                  className="icon-base ti tabler-chevron-left"
                  aria-hidden="true"
                />
              </Link>
              <Link to="/admin/orders" className="admin-quick-link">
                <span className="avatar avatar-md">
                  <span className="avatar-initial rounded bg-label-info">
                    <i
                      className="icon-base ti tabler-shopping-cart"
                      aria-hidden="true"
                    />
                  </span>
                </span>
                <span className="flex-grow-1">
                  <strong className="d-block">مدیریت سفارش‌ها</strong>
                  <small className="text-body-secondary">
                    بررسی و به‌روزرسانی وضعیت سفارش‌ها
                  </small>
                </span>
                <i
                  className="icon-base ti tabler-chevron-left"
                  aria-hidden="true"
                />
              </Link>
              <Link to="/admin/users" className="admin-quick-link">
                <span className="avatar avatar-md">
                  <span className="avatar-initial rounded bg-label-warning">
                    <i
                      className="icon-base ti tabler-users"
                      aria-hidden="true"
                    />
                  </span>
                </span>
                <span className="flex-grow-1">
                  <strong className="d-block">مشتریان</strong>
                  <small className="text-body-secondary">
                    مشاهده حساب‌های مشتریان
                  </small>
                </span>
                <i
                  className="icon-base ti tabler-chevron-left"
                  aria-hidden="true"
                />
              </Link>
              <Link to="/admin/reviews" className="admin-quick-link">
                <span className="avatar avatar-md">
                  <span className="avatar-initial rounded bg-label-danger">
                    <i
                      className="icon-base ti tabler-message-circle"
                      aria-hidden="true"
                    />
                  </span>
                </span>
                <span className="flex-grow-1">
                  <strong className="d-block">نظرات کاربران</strong>
                  <small className="text-body-secondary">
                    {loading
                      ? "در حال بررسی وضعیت نظرات..."
                      : `${pendingReviews.toLocaleString("fa-IR")} نظر در انتظار بررسی · ${reviews.filter((review) => review.status === "approved").length.toLocaleString("fa-IR")} منتشرشده`}
                  </small>
                </span>
                <i
                  className="icon-base ti tabler-chevron-left"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
