
from app import add_numbers, application_status


def test_add_numbers():
    assert add_numbers(10, 20) == 30


def test_application_status():
    assert application_status() == "Python application is running successfully"


def test_negative_numbers():
    assert add_numbers(-5, 10) == 5
