// export default function unsplashLoader({ src, width, quality }) {
//     const params = new URLSearchParams({
//         w: width.toString(),
//         q: (quality || 10).toString(),
//         fit: "crop",
//     });
//
//     // src می‌تونه با یا بدون https://images.unsplash.com شروع بشه
//     if (!src.startsWith("https://images.unsplash.com")) {
//         src = `https://images.unsplash.com/${src.replace(/^\/+/, "")}`;
//     }
//
//     return `${src}?${params.toString()}`;
// }
export default function customImageLoader({ src, width, quality }) {
    const params = new URLSearchParams({
        w: width.toString(),
        q: (quality || 75).toString(),
        fit: "crop",
    });

    // اگر URL کامل نیست (بدون https://)
    if (!/^https?:\/\//.test(src)) {
        // پیش‌فرض روی Unsplash
        src = `https://images.unsplash.com/${src.replace(/^\/+/, "")}`;
    }

    // اگه از LoremFlickr یا Picsum یا سایر منابع اومده
    if (src.includes("loremflickr.com") || src.includes("picsum.photos")) {
        // این سایت‌ها خودشون query خاص دارن، پس فقط width رو اعمال می‌کنیم
        return `${src}?${params.toString()}`;
    }

    // پیش‌فرض: unsplash
    return `${src}?${params.toString()}`;
}