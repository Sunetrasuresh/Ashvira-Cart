import json
from decimal import Decimal
from urllib.request import Request, urlopen

from django.core.management.base import BaseCommand
from django.utils.text import slugify

from stores.models import Category, Product

# DummyJSON has ~190 products with images, ratings, stock and categories.
# (FakeStoreAPI only has 20: https://fakestoreapi.com/products)
SOURCE_URL = "https://dummyjson.com/products?limit=0"


class Command(BaseCommand):
    help = "Import products from DummyJSON into the database (safe to run repeatedly)."

    def add_arguments(self, parser):
        parser.add_argument(
            "--rate",
            type=float,
            default=1.0,
            help="Multiply prices by this number (e.g. 84 to convert USD to INR). Default 1.",
        )

    def handle(self, *args, **options):
        rate = Decimal(str(options["rate"]))

        request = Request(SOURCE_URL, headers={"User-Agent": "Mozilla/5.0"})
        with urlopen(request, timeout=30) as response:
            items = json.load(response)["products"]

        created = updated = 0
        for item in items:
            category, _ = Category.objects.get_or_create(
                slug=slugify(item["category"]),
                defaults={"name": item["category"].replace("-", " ").title()},
            )
            price = (Decimal(str(item["price"])) * rate).quantize(Decimal("0.01"))

            _, was_created = Product.objects.update_or_create(
                external_id=item["id"],
                defaults={
                    "category": category,
                    "name": item["title"][:200],
                    "description": item.get("description", ""),
                    "price": price,
                    "image_url": item.get("thumbnail", ""),
                    "rating": round(item.get("rating", 0), 1),
                    "rating_count": len(item.get("reviews", [])),
                    "stock": item.get("stock", 0),
                },
            )
            created += was_created
            updated += not was_created

        self.stdout.write(self.style.SUCCESS(f"Done. {created} created, {updated} updated."))