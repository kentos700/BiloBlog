from django.contrib.auth.models import User
from django.core.management.base import BaseCommand

from blog.models import Category, Comment, Post


class Command(BaseCommand):
    help = "Create demo categories, user and posts for diploma presentation."

    def handle(self, *args, **options):
        users_data = [
            ("demo", "demo@example.com", "demo12345"),
            ("aziz", "aziz@example.com", "aziz12345"),
            ("malika", "malika@example.com", "malika12345"),
            ("dilshod", "dilshod@example.com", "dilshod12345"),
            ("nargiza", "nargiza@example.com", "nargiza12345"),
            ("admin_demo", "admin@example.com", "admin12345"),
        ]

        users = {}
        for username, email, password in users_data:
            user, created = User.objects.get_or_create(
                username=username,
                defaults={"email": email},
            )
            if created:
                user.set_password(password)
                if username == "admin_demo":
                    user.is_staff = True
                    user.is_superuser = True
                user.save()
            users[username] = user

        categories = {}
        category_names = [
            "Texnologiyalar",
            "Ta'lim",
            "Sayohat",
            "Dasturlash",
            "Dizayn",
            "Biznes",
            "Sog'liq",
            "Madaniyat",
            "Kitoblar",
            "Yangiliklar",
            "Sport",
            "Ilm-fan",
        ]
        for name in category_names:
            categories[name], _ = Category.objects.get_or_create(name=name)

        posts = [
            ("React va DRF qanday birga ishlaydi", "React qulay interfeys yaratadi, Django REST Framework esa xavfsiz API beradi. Bunday arxitektura zamonaviy web ilovalar uchun juda mos keladi.", "Texnologiyalar", "demo"),
            ("JWT autentifikatsiya nima uchun kerak", "JWT tokenlar foydalanuvchini xavfsiz aniqlashga yordam beradi. Access token qisqa muddat ishlaydi, refresh token esa sessiyani yangilash uchun qo'llanadi.", "Dasturlash", "aziz"),
            ("Diplom loyihasini qanday taqdim etish kerak", "Taqdimotda loyiha maqsadi, texnologiyalar, API endpointlar, xavfsizlik va foydalanuvchi interfeysi aniq ko'rsatilishi kerak.", "Ta'lim", "malika"),
            ("Blog uchun yaxshi maqola yozish sirlari", "Maqola aniq sarlavha, qisqa kirish, foydali asosiy qism va xulosa bilan yozilsa, o'quvchi uchun tushunarli bo'ladi.", "Kitoblar", "nargiza"),
            ("Responsive dizayn asoslari", "Telefon, planshet va kompyuter ekranlarida qulay ko'rinish yaratish uchun grid, flexbox va moslashuvchan o'lchamlardan foydalaniladi.", "Dizayn", "dilshod"),
            ("Startap g'oyasini tekshirish", "Yangi biznes g'oyasini boshlashdan oldin auditoriya, muammo, yechim va bozor talabini tekshirish muhim.", "Biznes", "aziz"),
            ("Sayohat blogi uchun kontent rejasi", "Sayohat maqolalarida marshrut, xarajatlar, fotosuratlar, maslahatlar va shaxsiy taassurotlar bo'lishi yaxshi natija beradi.", "Sayohat", "malika"),
            ("Python backend uchun nega qulay", "Python o'qilishi oson sintaksis, boy kutubxonalar va Django kabi kuchli frameworklar sababli backend ishlab chiqishda keng qo'llanadi.", "Dasturlash", "demo"),
            ("Sog'lom ish tartibi", "Dasturchilar uchun muntazam tanaffus, ko'z mashqlari, suv ichish va to'g'ri uyqu samaradorlikni oshiradi.", "Sog'liq", "nargiza"),
            ("O'zbek madaniyatida mehmondo'stlik", "Mehmondo'stlik xalqimiz qadriyatlaridan biri. Bu mavzu haqida blog yozish milliy ruhni ko'rsatishga yordam beradi.", "Madaniyat", "dilshod"),
            ("Sun'iy intellekt yangiliklari", "AI vositalari matn, rasm, kod va tahlil bilan ishlashni tezlashtirmoqda. Muhimi, ulardan mas'uliyat bilan foydalanish.", "Yangiliklar", "aziz"),
            ("Sport va intizom", "Sport insonni tartibga, sabrga va maqsad sari harakat qilishga o'rgatadi. Bu odatlar o'qish va ishda ham foydali.", "Sport", "malika"),
            ("Ilmiy maqola o'qish odati", "Ilmiy manbalarni o'qish tanqidiy fikrlashni rivojlantiradi va murakkab mavzularni chuqurroq tushunishga yordam beradi.", "Ilm-fan", "demo"),
            ("Frontendda holatni boshqarish", "Kichik ilovalarda React useState va Context yetarli bo'lishi mumkin. Katta loyihalarda esa qo'shimcha state management yechimlari kerak bo'ladi.", "Texnologiyalar", "dilshod"),
            ("Admin panel imkoniyatlari", "Django admin panel orqali foydalanuvchilar, maqolalar, kategoriyalar va izohlarni tez boshqarish mumkin.", "Dasturlash", "admin_demo"),
            ("O'qish uchun foydali odatlar", "Har kuni oz-ozdan o'qish, konspekt qilish va amaliy mashqlar bilimni mustahkamlaydi.", "Ta'lim", "nargiza"),
            ("Minimal interfeys afzalliklari", "Toza va sodda dizayn foydalanuvchiga kerakli harakatni tez topishga yordam beradi.", "Dizayn", "malika"),
            ("Mahalliy turizm haqida", "O'zbekistondagi tarixiy shaharlar, tog'li hududlar va milliy taomlar sayohat bloglari uchun ajoyib mavzu.", "Sayohat", "aziz"),
        ]

        created_posts = []
        for title, content, category_name, username in posts:
            post, _ = Post.objects.get_or_create(
                title=title,
                defaults={
                    "content": content,
                    "author": users[username],
                    "category": categories[category_name],
                },
            )
            created_posts.append(post)

        comment_texts = [
            "Juda foydali maqola, rahmat!",
            "Mavzu aniq va tushunarli yozilgan.",
            "Diplom taqdimoti uchun yaxshi misol bo'libdi.",
            "Keyingi maqolani ham kutamiz.",
        ]
        comment_authors = [users["aziz"], users["malika"], users["dilshod"], users["nargiza"]]
        for index, post in enumerate(created_posts):
            for offset in range(2):
                author = comment_authors[(index + offset) % len(comment_authors)]
                Comment.objects.get_or_create(
                    post=post,
                    author=author,
                    text=comment_texts[(index + offset) % len(comment_texts)],
                )

        self.stdout.write(
            self.style.SUCCESS(
                "Demo data created. Users: demo/demo12345, admin_demo/admin12345"
            )
        )
