
// 1. قائمة الموبايل
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");

if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
        mainNav.classList.toggle("open");
    });
}

// 2. نظام تتبع الشحنات التجريبي
const trackForm = document.getElementById("trackForm");

if (trackForm) {
    const shipments = {
        "SHP-101": {
            status: "قيد التوصيل",
            location: "غزة - شارع عمر المختار",
            expected: "اليوم الساعة 4:00 عصراً"
        },
        "SHP-102": {
            status: "في المستودع الرئيسي",
            location: "مركز الفرز المركزي",
            expected: "غداً"
        },
        "SHP-103": {
            status: "تم التسليم",
            location: "تم الاستلام من قبل العميل",
            expected: "مكتمل"
        }
    };

    trackForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const input = document.getElementById("trackingNumber");
        const resultBox = document.getElementById("trackResult");
        const code = input.value.trim().toUpperCase();

        resultBox.className = "track-result";

        if (code === "") {
            resultBox.classList.add("error");
            resultBox.innerHTML = "الرجاء إدخال رقم الشحنة أولاً.";
            return;
        }

        if (shipments[code]) {
            const info = shipments[code];
            resultBox.classList.add("success");
            resultBox.innerHTML =
                "<strong>رقم الشحنة:</strong> " + code + "<br>" +
                "<strong>الحالة:</strong> " + info.status + "<br>" +
                "<strong>الموقع الحالي:</strong> " + info.location + "<br>" +
                "<strong>الموعد المتوقع:</strong> " + info.expected;
        } else {
            resultBox.classList.add("error");
            resultBox.innerHTML = "لم يتم العثور على شحنة بهذا الرقم. جرب: SHP-101 أو SHP-102 أو SHP-103";
        }
    });
}

// 3. رسالة تأكيد عند إرسال نموذج التواصل
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const msgBox = document.getElementById("contactResult");

        msgBox.className = "track-result success";
        msgBox.innerHTML = "شكراً لك يا " + name + "، تم استلام رسالتك بنجاح وسنتواصل معك قريباً.";

        contactForm.reset();
    });
}