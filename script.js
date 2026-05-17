// اطلاعات کنسول برای نمایش در Developer Tools
console.log("🚀 ParsyAI - اولین بازار آنلاین هوش مصنوعی در ایران");
console.log("📅 راه‌اندازی: به زودی");
console.log("👨‍💻 طراحی و توسعه توسط مجتبی وندائی");
console.log("✨ این سایت تماماً با کمک هوش مصنوعی ساخته شده است");

// دریافت سال جاری برای نمایش در کنسول
const currentYear = new Date().getFullYear();
console.log(`© ${currentYear} - کلیه حقوق مادی و معنوی متعلق به آقای مجتبی وندائی می‌باشد`);

// کلیک روی لوگو (اختیاری)
const logo = document.querySelector('.logo');
if (logo) {
    logo.addEventListener('click', () => {
        console.log("🖱️ لوگو کلیک شد - درود بر مجتبی وندائی");
    });
}

// انیمیشن ورود آرام برای کادر دوم
window.addEventListener('load', () => {
    const footerCard = document.querySelector('.footer-card');
    if (footerCard) {
        footerCard.style.opacity = '0';
        footerCard.style.transform = 'translateY(20px)';
        footerCard.style.transition = 'all 0.6s ease-out';
        
        setTimeout(() => {
            footerCard.style.opacity = '1';
            footerCard.style.transform = 'translateY(0)';
        }, 200);
    }
    
    console.log("✅ صفحه با موفقیت بارگذاری شد - بدون نیاز به اسکرول");
});

// نمایش پیام خوش‌آمدگویی در کنسول بعد از 2 ثانیه
setTimeout(() => {
    console.log("%cبه زودی با بهترین خدمات هوش مصنوعی در خدمت شما خواهیم بود!", "color: #667eea; font-size: 12px; font-weight: bold;");
}, 2000);

// بررسی ارتفاع صفحه و اطمینان از عدم اسکرول
function checkOverflow() {
    if (document.body.scrollHeight > window.innerHeight) {
        console.warn("⚠️ توجه: صفحه نیاز به اسکرول دارد! در حال بهینه‌سازی...");
        // در صورت نیاز، فونت‌ها را کمی کوچک‌تر می‌کنیم
        const root = document.documentElement;
        const currentFontSize = parseFloat(getComputedStyle(root).fontSize);
        if (currentFontSize > 14) {
            root.style.fontSize = (currentFontSize - 1) + 'px';
        }
    } else {
        console.log("✅ صفحه کاملاً در یک صفحه نمایش داده می‌شود - بدون نیاز به اسکرول");
    }
}

// اجرای بررسی بعد از بارگذاری کامل
window.addEventListener('load', checkOverflow);
window.addEventListener('resize', checkOverflow);