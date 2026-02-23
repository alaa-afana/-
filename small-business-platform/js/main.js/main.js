/************************************
 *  main.js - إدارة المشاريع + التفاعل
 ************************************/

/* 1️⃣ مصفوفة المشاريع */
const projects = [
    { id: 1, title: "موقع شخصي", category: "web", description: "تصميم موقع شخصي باستخدام HTML وCSS" },
    { id: 2, title: "تطبيق ToDo", category: "app", description: "تطبيق لإدارة المهام باستخدام JavaScript" },
    { id: 3, title: "متجر إلكتروني", category: "web", description: "متجر إلكتروني باستخدام React" },
    { id: 4, title: "لعبة بسيطة", category: "game", description: "لعبة تفاعلية باستخدام Phaser" },
];

/* 2️⃣ دالة عرض المشاريع في HTML */
function displayProjects(items) {
    const container = $("#projects-container");
    container.empty(); // تنظيف الحاوية قبل إعادة العرض

    items.forEach(project => {
        container.append(`
            <div class="project-card">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <span class="category">${project.category}</span>
            </div>
        `);
    });
}

/* 3️⃣ عند تحميل الصفحة، عرض كل المشاريع */
$(document).ready(function() {
    displayProjects(projects);

    /************************************
     *  فلترة المشاريع حسب الفئة
     ************************************/
    $(".filter-btn").click(function() {
        const category = $(this).data("category");

        if(category === "all") {
            displayProjects(projects);
        } else {
            const filtered = projects.filter(p => p.category === category);
            displayProjects(filtered);
        }

        // تفعيل الزر المحدد
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");
    });

    /************************************
     *  تغيير عنوان الصفحة عند الضغط على زر
     ************************************/
    $("#change-title").click(function() {
        $("#main-title").text("مرحبا بك في مشاريعي!");
    });

    /************************************
     *  أنيميشن على المشاريع عند المرور بالماوس
     ************************************/
    $(document).on("mouseenter", ".project-card", function() {
        $(this).animate({ fontSize: "1.2em", opacity: 0.8 }, 300);
    });

    $(document).on("mouseleave", ".project-card", function() {
        $(this).animate({ fontSize: "1em", opacity: 1 }, 300);
    });

    /************************************
     *  التحقق من صحة الفورم قبل الإرسال
     ************************************/
    $("#contact-form").submit(function(e) {
        e.preventDefault(); // منع الإرسال الافتراضي

        const name = $("#name").val().trim();
        const email = $("#email").val().trim();
        const message = $("#message").val().trim();
        const msgBox = $("#form-message");

        // التحقق من الحقول الفارغة
        if(name === "" || email === "" || message === "") {
            msgBox.text("الرجاء ملء جميع الحقول").css("color", "red");
            return;
        }

        // التحقق من البريد الإلكتروني
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailPattern.test(email)) {
            msgBox.text("البريد الإلكتروني غير صالح").css("color", "red");
            return;
        }

        // إذا كل شيء صحيح
        msgBox.text("تم الإرسال بنجاح!").css("color", "green");
        $(this)[0].reset(); // مسح الفورم
    });
});
