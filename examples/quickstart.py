"""Three requests: your balance, one number, and an estimate. Needs `requests` and DIALFAR_API_KEY."""
import os

import requests

API = "https://dialfar.com/api/v1"
headers = {"Authorization": f"Bearer {os.environ['DIALFAR_API_KEY']}"}


def request(method, path, **kwargs):
    res = requests.request(method, API + path, headers=headers, timeout=30, **kwargs)
    body = res.json()
    if not res.ok:
        raise RuntimeError(f"{body['error']['code']}: {body['error']['message']}")
    return body["data"]


balance = request("GET", "/balance")
print("Balance:", balance["balance"])

number = request("GET", "/numbers/lookup", params={"number": "+44 20 7946 0958"})
print(number["formatted"], f"${number['rateUsdPerMinute']}/min" if number["reachableFromAbroad"] else number["reason"])

calls = [{"countryOrNumber": "+44 20 7946 0958", "minutes": 20}, {"countryOrNumber": "Japan", "lineType": "mobile", "minutes": 5}]
estimate = request("POST", "/estimates", json={"calls": calls})
print("Estimate:", estimate["totalEstimatedCostUsd"], "(covered)" if estimate["balanceCoversEstimate"] else f"(short by ${estimate['shortfallUsd']})")
