// src/pages/Checkout.jsx
import React, { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";
import { courses } from "../data/courses";

export default function Checkout() {
  const location = useLocation();
  const { state } = location || {};
  const selectedCourseId = state?.courseId;

  // Find course by id fallback to first course
  const course = useMemo(() => {
    if (selectedCourseId) {
      return courses.find((c) => c.id === selectedCourseId) || courses[0];
    }
    // fallback: if user navigates directly to /checkout, show first course
    return courses[0];
  }, [selectedCourseId]);

  // Form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zipcode, setZipcode] = useState("");

  // Payment methods (B = show selection UI per your choice)
  const paymentMethods = [
    { id: "card", label: "Thẻ tín dụng / Ghi nợ" },
    { id: "momo", label: "Momo / Ví điện tử" },
    { id: "vnpay", label: "VNPAY / QR" },
    { id: "cod", label: "Thanh toán khi nhận hàng (COD)" },
  ];
  const [selectedPayment, setSelectedPayment] = useState("card");

  // Coupon demo
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(null); // { code, percent, value }
  const [couponError, setCouponError] = useState("");

  // Pricing (mock)
  const basePrice = 899000; // default shown in Figma
  const [customPrice, setCustomPrice] = useState(basePrice);

  // compute discount from coupon
  const discountAmount = useMemo(() => {
    if (!couponApplied) return 0;
    if (couponApplied.type === "percent") {
      return Math.round((customPrice * couponApplied.value) / 100);
    }
    if (couponApplied.type === "fixed") {
      return couponApplied.value;
    }
    return 0;
  }, [couponApplied, customPrice]);

  const total = Math.max(customPrice - discountAmount, 0);

  // handle apply coupon (demo codes)
  const handleApplyCoupon = () => {
    const code = (coupon || "").trim().toUpperCase();
    setCouponError("");
    setCouponApplied(null);
    if (!code) {
      setCouponError("Nhập mã giảm giá.");
      return;
    }

    // Demo coupon logic:
    // SAVE10 => 10% off
    // OFF50K => 50,000đ off
    if (code === "SAVE10") {
      setCouponApplied({ code, type: "percent", value: 10 });
    } else if (code === "OFF50K") {
      setCouponApplied({ code, type: "fixed", value: 50000 });
    } else {
      setCouponError("Mã giảm giá không hợp lệ.");
    }
  };

  // handle checkout (mock)
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleCompletePayment = (e) => {
    e.preventDefault();
    setError("");
    // basic validation
    if (!firstName || !email || !phone) {
      setError("Vui lòng điền Họ, Email và Số điện thoại.");
      return;
    }

    // mock processing
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      // here you would normally call your payment API or redirect to payment gateway
      // we keep it mock for demo (Figma-like)
    }, 900);
  };

  useEffect(() => {
    // if the course data contains a different price field, use it
    // e.g., course.priceNumber — otherwise fallback to basePrice
    if (course?.priceNumber) {
      setCustomPrice(course.priceNumber);
    } else {
      setCustomPrice(basePrice);
    }
  }, [course]);

  return (
    <div className="bg-white min-h-screen pt-20">
      <Navbar />
      <div className="w-full  mx-auto grid md:grid-cols-3 gap-8 p-8">
        {/* Left - Billing form */}
        <form
          onSubmit={handleCompletePayment}
          className="md:col-span-2 bg-white p-8 rounded-2xl shadow"
        >
          <h2 className="text-2xl font-semibold mb-6">Thanh toán</h2>

          {/* Contact info */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Họ</label>
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full mt-1 px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-300"
                placeholder="Nguyễn"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Tên</label>
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full mt-1 px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-300"
                placeholder="Văn A"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-300"
              placeholder="email@example.com"
            />
          </div>

          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700">Số điện thoại</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mt-1 px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-300"
              placeholder="0912345678"
            />
          </div>

          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700">Địa chỉ</label>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full mt-1 px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-300"
              placeholder="Số nhà, tên đường"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="text-sm font-medium text-gray-700">Thành phố</label>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full mt-1 px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-300"
                placeholder="Hà Nội"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Mã bưu điện</label>
              <input
                value={zipcode}
                onChange={(e) => setZipcode(e.target.value)}
                className="w-full mt-1 px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-300"
                placeholder="100000"
              />
            </div>
          </div>

          {/* Payment methods */}
          <div className="mb-6 bg-white rounded-lg">
            <h3 className="text-lg font-semibold mb-3">Phương thức thanh toán</h3>
            <div className="grid gap-3">
              {paymentMethods.map((m) => (
                <label
                  key={m.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer ${
                    selectedPayment === m.id
                      ? "border-indigo-600 bg-indigo-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={selectedPayment === m.id}
                    onChange={() => setSelectedPayment(m.id)}
                    className="h-4 w-4"
                  />
                  <span className="font-medium">{m.label}</span>

                  {/* show small hint text for some methods */}
                  <span className="ml-auto text-sm text-gray-500">
                    {m.id === "momo" ? "Ví điện tử nhanh" : m.id === "cod" ? "Thanh toán khi nhận" : ""}
                  </span>
                </label>
              ))}
            </div>

            {/* show additional input for card if card selected */}
            {selectedPayment === "card" && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                <input
                  placeholder="Số thẻ"
                  className="col-span-2 px-3 py-2 bg-gray-100 rounded-lg"
                />
                <input placeholder="MM/YY" className="px-3 py-2 bg-gray-100 rounded-lg" />
                <input placeholder="CVC" className="px-3 py-2 bg-gray-100 rounded-lg" />
                <input placeholder="Tên in trên thẻ" className="col-span-3 px-3 py-2 bg-gray-100 rounded-lg" />
              </div>
            )}

            {/* QR / momo might show alternate UI, but for mock we keep simple */}
          </div>

          {/* Error or success summary */}
          {error && <p className="text-red-600 mb-4">{error}</p>}
          {success && (
            <div className="mb-4 p-4 bg-green-50 text-green-800 rounded-lg">
              Thanh toán thành công (mock). Cảm ơn bạn đã mua khóa học!
            </div>
          )}

            <div className="flex gap-4">    

            <button
              type="button"
              onClick={() => {
                // quick save form (demo)
                alert("Lưu thông tin (demo)");
              }}
              className="px-4 py-3 border rounded-lg text-gray-700"
            >
              Lưu thông tin
            </button>
          </div>
        </form>

        {/* Right - Order summary */}
        <aside className="space-y-4 md:sticky top-20">
          <div className="bg-white p-6 rounded-2xl shadow w-full md:w-[380px]">
            <h3 className="text-lg font-semibold mb-4">Đơn hàng của bạn</h3>

            <div className="flex items-start gap-4 mb-4">
              <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                {course?.image ? (
                  // handle possible remote or local path
                  <img
                    src={course.image.startsWith("http") ? course.image : course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-xs text-gray-400">No image</div>
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium">{course?.title}</p>
                <p className="text-sm text-gray-500 mt-1">{course?.instructor || "Thầy Nguyễn Văn An"}</p>
              </div>
            </div>

            <div className="border-t pt-3">
              <div className="flex justify-between text-sm text-gray-700 mb-2">
                <span>Tạm tính</span>
                <span>{customPrice.toLocaleString("vi-VN")}đ</span>
              </div>

              <div className="flex justify-between text-sm text-gray-700 mb-2">
                <span>Giảm giá</span>
                <span className={`${discountAmount > 0 ? "text-green-600" : "text-gray-400"}`}>
                  -{discountAmount.toLocaleString("vi-VN")}đ
                </span>
              </div>

              <div className="flex justify-between text-lg font-bold mt-4 mb-4">
                <span>Tổng cộng</span>
                <span>{total.toLocaleString("vi-VN")}đ</span>
              </div>

              {/* Coupon */}
              <div className="mb-4">
                <label className="text-sm font-medium text-gray-700">Mã giảm giá</label>
                <div className="flex gap-2 mt-2">
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Nhập mã..."
                    className="flex-1 px-4 py-2 bg-gray-100 rounded-lg"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="px-4 py-2 bg-gray-200 rounded-lg"
                  >
                    Áp dụng
                  </button>
                </div>
                {couponError && <p className="text-sm text-red-600 mt-2">{couponError}</p>}
                {couponApplied && (
                  <p className="text-sm text-green-700 mt-2">
                    Đã áp dụng: <span className="font-medium">{couponApplied.code}</span>
                  </p>
                )}
              </div>

              <button
                onClick={handleCompletePayment}
                disabled={processing || success}
                className="w-full py-3 rounded-lg bg-gray-700 text-white font-medium hover:bg-gray-600 transition"
              >
                {processing ? "Đang xử lý..." : success ? "Thanh toán xong" : "Hoàn tất thanh toán"}
              </button>

              <p className="text-center text-xs text-gray-400 mt-3">
                Thanh toán an toàn và bảo mật<br />
                🔒 Mã hóa SSL 256-bit
              </p>
            </div>
          </div>

          {/* Refund policy / info */}
          <div className="bg-white p-6 rounded-2xl shadow w-full md:w-[380px]">
            <h4 className="font-semibold mb-3">Chính sách hoàn tiền</h4>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>✓ Hoàn tiền 100% trong 7 ngày đầu</li>
              <li>✓ Không hài lòng? Đảm bảo hoàn tiền</li>
              <li>✓ Hỗ trợ 24/7</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
