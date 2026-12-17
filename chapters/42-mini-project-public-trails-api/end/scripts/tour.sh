#!/bin/bash
# A tour of the api: one line for each call
API=localhost:3000/api/v1
KEY="x-api-key: dev-key-mobile"

# Only the status code of a call
status() { curl -s -o /dev/null -w "%{http_code}" "$@"; }

echo "no key:        $(status $API/trails)"
echo "list:          $(status -H "$KEY" $API/trails)"
echo "one trail:     $(status -H "$KEY" $API/trails/alpine-lake)"
echo "missing trail: $(status -H "$KEY" $API/trails/nowhere)"
echo "wrong region:  $(status -H "$KEY" "$API/trails?region=moon")"
echo "description:   $(status $API/openapi.json)"
echo "bad webhook:   $(status -X POST -d '{}' localhost:3000/api/webhooks/content)"
