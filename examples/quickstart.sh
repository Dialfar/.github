#!/bin/sh
# Three requests: your balance, one number, and an estimate. Needs DIALFAR_API_KEY.
API=https://dialfar.com/api/v1

curl -s "$API/balance" -H "Authorization: Bearer $DIALFAR_API_KEY"
echo
curl -s -G "$API/numbers/lookup" --data-urlencode "number=+44 20 7946 0958" -H "Authorization: Bearer $DIALFAR_API_KEY"
echo
curl -s "$API/estimates" -H "Authorization: Bearer $DIALFAR_API_KEY" -H "Content-Type: application/json" \
  -d '{"calls": [{"countryOrNumber": "+44 20 7946 0958", "minutes": 20}, {"countryOrNumber": "Japan", "lineType": "mobile", "minutes": 5}]}'
echo
