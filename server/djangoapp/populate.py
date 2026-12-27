from .models import CarMake, CarModel


def initiate():
    makes = [
        (
            "NISSAN",
            "Japanese",
            [("Pathfinder", "SUV"), ("Qashqai", "SUV"), ("XTRAIL", "SUV")],
        ),
        (
            "Mercedes",
            "German",
            [("A-Class", "SUV"), ("C-Class", "SUV"), ("E-Class", "SUV")],
        ),
        ("Audi", "German", [("A4", "SUV"), ("A5", "SUV"), ("A6", "SUV")]),
        (
            "Kia",
            "Korean",
            [("Sorrento", "SUV"), ("Carnival", "SUV"), ("Cerato", "Sedan")],
        ),
        (
            "Toyota",
            "Japanese",
            [("Corolla", "Sedan"), ("Camry", "Sedan"), ("Kluger", "SUV")],
        ),
    ]
    for name, country, cars in makes:
        make = CarMake.objects.create(
            name=name, description=f"Great cars. {country} technology"
        )
        for model_name, car_type in cars:
            CarModel.objects.create(
                car_make=make,
                name=model_name,
                type=car_type.upper(),
                year=2023,
            )
