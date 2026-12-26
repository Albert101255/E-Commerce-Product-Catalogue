import asyncio

from sqlalchemy import select

from app.db.base import AsyncSessionLocal, Base, engine
from app.models import cart, order, payment, user, warehouse  # noqa: F401
from app.models.product import Brand, Category, Product, ProductVariant

SEED_CATEGORIES = [
    {"name": "Audio", "slug": "audio"},
    {"name": "Workspace", "slug": "workspace"},
    {"name": "Carry", "slug": "carry"},
    {"name": "Home", "slug": "home"},
    {"name": "Wearables", "slug": "wearables"},
]

SEED_BRANDS = [
    {"name": "Kinetik", "slug": "kinetik"},
    {"name": "Atelier North", "slug": "atelier-north"},
    {"name": "Monolith", "slug": "monolith"},
    {"name": "Harbor & Co", "slug": "harbor-co"},
    {"name": "Vespera", "slug": "vespera"},
    {"name": "Formwork", "slug": "formwork"},
]

SEED_PRODUCTS = [
    {
        "sku": "KIN-HP-01",
        "name": "Reference Over-Ear Headphones",
        "slug": "reference-over-ear-headphones",
        "price": 349.00,
        "category": "audio",
        "brand": "kinetik",
        "stock": 42,
        "featured": True,
        "seo_title": "Reference Over-Ear Headphones | Apex Commerce",
        "variants": [
            {"sku": "KIN-HP-01-BLK", "name": "Matte Black", "price": 349.00, "stock": 24, "attributes": {"color": "Matte Black"}},
            {"sku": "KIN-HP-01-SLV", "name": "Brushed Silver", "price": 349.00, "stock": 18, "attributes": {"color": "Brushed Silver"}},
        ],
    },
    {
        "sku": "KIN-EB-02",
        "name": "Studio Wireless Earbuds",
        "slug": "studio-wireless-earbuds",
        "price": 189.00,
        "category": "audio",
        "brand": "kinetik",
        "stock": 65,
        "featured": True,
        "seo_title": "Studio Wireless Earbuds | Apex Commerce",
        "variants": [
            {"sku": "KIN-EB-02-GRF", "name": "Graphite", "price": 189.00, "stock": 35, "attributes": {"color": "Graphite"}},
            {"sku": "KIN-EB-02-STN", "name": "Warm Stone", "price": 189.00, "stock": 30, "attributes": {"color": "Warm Stone"}},
        ],
    },
    {
        "sku": "MON-SP-01",
        "name": "Acoustic Bookshelf Speaker",
        "slug": "acoustic-bookshelf-speaker",
        "price": 279.00,
        "category": "audio",
        "brand": "monolith",
        "stock": 19,
        "featured": False,
        "seo_title": "Acoustic Bookshelf Speaker | Apex Commerce",
        "variants": [
            {"sku": "MON-SP-01-WAL", "name": "Walnut / Charcoal", "price": 279.00, "stock": 11, "attributes": {"finish": "Walnut"}},
            {"sku": "MON-SP-01-OAK", "name": "Natural Oak", "price": 279.00, "stock": 8, "attributes": {"finish": "Oak"}},
        ],
    },
    {
        "sku": "FRM-KB-01",
        "name": "Tactile 75% Mechanical Keyboard",
        "slug": "tactile-75-mechanical-keyboard",
        "price": 219.00,
        "category": "workspace",
        "brand": "formwork",
        "stock": 31,
        "featured": True,
        "seo_title": "Tactile 75% Mechanical Keyboard | Apex Commerce",
        "variants": [
            {"sku": "FRM-KB-01-TAC", "name": "Charcoal / Tactile", "price": 219.00, "stock": 16, "attributes": {"switch": "Tactile"}},
            {"sku": "FRM-KB-01-LIN", "name": "Alabaster / Linear", "price": 219.00, "stock": 15, "attributes": {"switch": "Linear"}},
        ],
    },
    {
        "sku": "FRM-LM-02",
        "name": "Architectural Task Lamp",
        "slug": "architectural-task-lamp",
        "price": 165.00,
        "category": "workspace",
        "brand": "formwork",
        "stock": 28,
        "featured": True,
        "seo_title": "Architectural Task Lamp | Apex Commerce",
        "variants": [
            {"sku": "FRM-LM-02-BLK", "name": "Anodized Black", "price": 165.00, "stock": 18, "attributes": {"finish": "Anodized Black"}},
            {"sku": "FRM-LM-02-BRZ", "name": "Dark Bronze", "price": 175.00, "stock": 10, "attributes": {"finish": "Dark Bronze"}},
        ],
    },
    {
        "sku": "MON-MS-03",
        "name": "Precision Wireless Mouse",
        "slug": "precision-wireless-mouse",
        "price": 109.00,
        "category": "workspace",
        "brand": "monolith",
        "stock": 54,
        "featured": False,
        "seo_title": "Precision Wireless Mouse | Apex Commerce",
        "variants": [
            {"sku": "MON-MS-03-OBS", "name": "Obsidian", "price": 109.00, "stock": 34, "attributes": {"color": "Obsidian"}},
            {"sku": "MON-MS-03-SLT", "name": "Cool Slate", "price": 109.00, "stock": 20, "attributes": {"color": "Cool Slate"}},
        ],
    },
    {
        "sku": "AN-DK-04",
        "name": "Wool Felt Desk Mat",
        "slug": "wool-felt-desk-mat",
        "price": 68.00,
        "category": "workspace",
        "brand": "atelier-north",
        "stock": 80,
        "featured": False,
        "seo_title": "Wool Felt Desk Mat | Apex Commerce",
        "variants": [
            {"sku": "AN-DK-04-MED", "name": "Medium (70×30 cm)", "price": 68.00, "stock": 45, "attributes": {"size": "Medium"}},
            {"sku": "AN-DK-04-LRG", "name": "Large (90×40 cm)", "price": 84.00, "stock": 35, "attributes": {"size": "Large"}},
        ],
    },
    {
        "sku": "HC-BP-01",
        "name": "Everyday Transit Backpack 22L",
        "slug": "everyday-transit-backpack-22l",
        "price": 225.00,
        "category": "carry",
        "brand": "harbor-co",
        "stock": 37,
        "featured": True,
        "seo_title": "Everyday Transit Backpack 22L | Apex Commerce",
        "variants": [
            {"sku": "HC-BP-01-BLK", "name": "Ballistic Black", "price": 225.00, "stock": 22, "attributes": {"color": "Black"}},
            {"sku": "HC-BP-01-OLV", "name": "Field Olive", "price": 225.00, "stock": 15, "attributes": {"color": "Olive"}},
        ],
    },
    {
        "sku": "HC-WL-02",
        "name": "Full-Grain Leather Cardholder",
        "slug": "full-grain-leather-cardholder",
        "price": 79.00,
        "category": "carry",
        "brand": "harbor-co",
        "stock": 92,
        "featured": False,
        "seo_title": "Full-Grain Leather Cardholder | Apex Commerce",
        "variants": [
            {"sku": "HC-WL-02-CGN", "name": "Cognac", "price": 79.00, "stock": 46, "attributes": {"color": "Cognac"}},
            {"sku": "HC-WL-02-ESP", "name": "Espresso", "price": 79.00, "stock": 46, "attributes": {"color": "Espresso"}},
        ],
    },
    {
        "sku": "HC-WF-03",
        "name": "Weekender Duffel 40L",
        "slug": "weekender-duffel-40l",
        "price": 265.00,
        "category": "carry",
        "brand": "harbor-co",
        "stock": 21,
        "featured": False,
        "seo_title": "Weekender Duffel 40L | Apex Commerce",
        "variants": [
            {"sku": "HC-WF-03-CHR", "name": "Charcoal Canvas", "price": 265.00, "stock": 13, "attributes": {"color": "Charcoal"}},
            {"sku": "HC-WF-03-SND", "name": "Sand Canvas", "price": 265.00, "stock": 8, "attributes": {"color": "Sand"}},
        ],
    },
    {
        "sku": "VES-KT-01",
        "name": "Gooseneck Pour-Over Kettle",
        "slug": "gooseneck-pour-over-kettle",
        "price": 148.00,
        "category": "home",
        "brand": "vespera",
        "stock": 33,
        "featured": True,
        "seo_title": "Gooseneck Pour-Over Kettle | Apex Commerce",
        "variants": [
            {"sku": "VES-KT-01-BLK", "name": "Matte Black", "price": 148.00, "stock": 20, "attributes": {"finish": "Matte Black"}},
            {"sku": "VES-KT-01-WHT", "name": "Warm White", "price": 148.00, "stock": 13, "attributes": {"finish": "Warm White"}},
        ],
    },
    {
        "sku": "VES-MG-02",
        "name": "Double-Wall Ceramic Tumbler",
        "slug": "double-wall-ceramic-tumbler",
        "price": 42.00,
        "category": "home",
        "brand": "vespera",
        "stock": 110,
        "featured": False,
        "seo_title": "Double-Wall Ceramic Tumbler | Apex Commerce",
        "variants": [
            {"sku": "VES-MG-02-ASH", "name": "Ash Grey", "price": 42.00, "stock": 60, "attributes": {"color": "Ash Grey"}},
            {"sku": "VES-MG-02-CLY", "name": "Terracotta Clay", "price": 42.00, "stock": 50, "attributes": {"color": "Terracotta"}},
        ],
    },
    {
        "sku": "VES-GR-03",
        "name": "Precision Burr Coffee Grinder",
        "slug": "precision-burr-coffee-grinder",
        "price": 235.00,
        "category": "home",
        "brand": "vespera",
        "stock": 18,
        "featured": False,
        "seo_title": "Precision Burr Coffee Grinder | Apex Commerce",
        "variants": [
            {"sku": "VES-GR-03-BLK", "name": "Matte Black", "price": 235.00, "stock": 12, "attributes": {"finish": "Matte Black"}},
            {"sku": "VES-GR-03-STN", "name": "Stone Silver", "price": 235.00, "stock": 6, "attributes": {"finish": "Stone Silver"}},
        ],
    },
    {
        "sku": "AN-WT-01",
        "name": "Minimal Field Watch 40mm",
        "slug": "minimal-field-watch-40mm",
        "price": 295.00,
        "category": "wearables",
        "brand": "atelier-north",
        "stock": 26,
        "featured": True,
        "seo_title": "Minimal Field Watch 40mm | Apex Commerce",
        "variants": [
            {"sku": "AN-WT-01-BLK", "name": "Black Dial / Leather", "price": 295.00, "stock": 14, "attributes": {"strap": "Leather"}},
            {"sku": "AN-WT-01-SLV", "name": "Silver Dial / Mesh", "price": 315.00, "stock": 12, "attributes": {"strap": "Steel Mesh"}},
        ],
    },
    {
        "sku": "AN-SG-02",
        "name": "Acetate Polarized Sunglasses",
        "slug": "acetate-polarized-sunglasses",
        "price": 158.00,
        "category": "wearables",
        "brand": "atelier-north",
        "stock": 44,
        "featured": False,
        "seo_title": "Acetate Polarized Sunglasses | Apex Commerce",
        "variants": [
            {"sku": "AN-SG-02-TOR", "name": "Dark Tortoise", "price": 158.00, "stock": 24, "attributes": {"frame": "Tortoise"}},
            {"sku": "AN-SG-02-BLK", "name": "Piano Black", "price": 158.00, "stock": 20, "attributes": {"frame": "Black"}},
        ],
    },
    {
        "sku": "MON-ST-04",
        "name": "Aluminum Monitor Riser",
        "slug": "aluminum-monitor-riser",
        "price": 139.00,
        "category": "workspace",
        "brand": "monolith",
        "stock": 39,
        "featured": False,
        "seo_title": "Aluminum Monitor Riser | Apex Commerce",
        "variants": [
            {"sku": "MON-ST-04-SLV", "name": "Natural Aluminum", "price": 139.00, "stock": 22, "attributes": {"finish": "Silver"}},
            {"sku": "MON-ST-04-GRY", "name": "Space Grey", "price": 139.00, "stock": 17, "attributes": {"finish": "Space Grey"}},
        ],
    },
]


async def seed_catalog() -> None:
    async with AsyncSessionLocal() as db:
        existing = (await db.execute(select(Product).limit(1))).scalar_one_or_none()
        if existing:
            print("Catalog already populated; skipping seed.")
            return

        categories: dict[str, Category] = {}
        for c in SEED_CATEGORIES:
            cat = Category(name=c["name"], slug=c["slug"], is_active=True)
            db.add(cat)
            await db.flush()
            categories[c["slug"]] = cat

        brands: dict[str, Brand] = {}
        for b in SEED_BRANDS:
            brand = Brand(name=b["name"], slug=b["slug"])
            db.add(brand)
            await db.flush()
            brands[b["slug"]] = brand

        for p in SEED_PRODUCTS:
            product = Product(
                sku=p["sku"],
                name=p["name"],
                slug=p["slug"],
                price=p["price"],
                category_id=categories[p["category"]].id,
                brand_id=brands[p["brand"]].id,
                quantity_in_stock=p["stock"],
                images=[],
                is_active=True,
                is_featured=p["featured"],
                seo_title=p["seo_title"],
            )
            db.add(product)
            await db.flush()
            for v in p["variants"]:
                db.add(
                    ProductVariant(
                        product_id=product.id,
                        sku=v["sku"],
                        name=v["name"],
                        price=v["price"],
                        quantity_in_stock=v["stock"],
                        attributes=v["attributes"],
                    )
                )

        await db.commit()
        print(f"Seeded {len(SEED_PRODUCTS)} products successfully.")


async def init_db() -> None:
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("Database tables initialized successfully.")
    await seed_catalog()


if __name__ == "__main__":
    asyncio.run(init_db())
