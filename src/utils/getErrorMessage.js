export function getErrorMessage(error) {
  // اگر axios خطا داشته باشد
  const status = error.response?.status;

  // 404 - پیدا نشد
  if (status === 404) return "موردی برای نمایش یافت نشد.";

  // 400 - درخواست اشتباه
  if (status === 400)
    return "درخواست شما معتبر نیست، لطفاً ورودی‌ها را بررسی کنید.";

  // 401 - نیاز به ورود
  if (status === 401) return "برای انجام این عملیات باید وارد حساب شوید.";

  // 403 - دسترسی غیرمجاز
  if (status === 403) return "شما اجازه دسترسی به این بخش را ندارید.";

  // 500 - خطای سرور
  if (status === 500)
    return "مشکلی در سرور رخ داده است، لطفاً بعداً تلاش کنید.";

  // خطای شبکه (قطع اینترنت)
  if (error.message === "Network Error") return "اتصال اینترنت برقرار نیست.";

  // Timeout
  if (error.code === "ECONNABORTED") return "پاسخ سرور بیش از حد طول کشید.";

  // خطای ناشناخته
  return "خطای ناشناخته‌ای رخ داده است، لطفاً بعداً تلاش کنید.";
}
